import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ClaimsPage } from './components/ClaimsPage';
import { FeedbackModal } from './components/FeedbackModal';
import { ReportsPage } from './components/ReportsPage';
import { SettingsPage } from './components/SettingsPage';
import { Sidebar } from './components/Sidebar';
import { TopBar } from './components/TopBar';
import { INITIAL_CLAIMS, computeEscalation } from './data/mockClaims';
import {
  ClaimRecord,
  EscalationFilter,
  FeedbackCategory,
  FeedbackSubmission,
  NavPage,
  OutcomeFilter,
  SortOption,
} from './types/claims';

const PAGE_SIZE = 5;

function escapeCsvCell(value: string): string {
  if (/[",\n\r]/.test(value)) {
    return `"${value.replace(/"/g, '""')}"`;
  }
  return value;
}

export default function App() {
  const [activePage, setActivePage] = useState<NavPage>('claims');
  const [claims, setClaims] = useState<ClaimRecord[]>(INITIAL_CLAIMS);
  const [selectedClaimId, setSelectedClaimId] = useState<string | null>(null);
  const [predictingIds, setPredictingIds] = useState<Set<string>>(new Set());
  const [isBatchPredicting, setIsBatchPredicting] = useState(false);

  const [outcomeFilter, setOutcomeFilter] = useState<OutcomeFilter>('All');
  const [escalationFilter, setEscalationFilter] = useState<EscalationFilter>('All');
  const [sortBy, setSortBy] = useState<SortOption>('newest');
  const [currentPage, setCurrentPage] = useState(1);

  const [isFeedbackOpen, setIsFeedbackOpen] = useState(false);
  const [feedbackList, setFeedbackList] = useState<FeedbackSubmission[]>([]);

  const timersRef = useRef<number[]>([]);
  const isMountedRef = useRef(true);

  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
      timersRef.current.forEach((timerId) => window.clearTimeout(timerId));
      timersRef.current = [];
    };
  }, []);

  const applyClaimPrediction = useCallback((claimId: string) => {
    setClaims((prev) =>
      prev.map((claim) => {
        if (claim.id !== claimId) return claim;
        const escalation = computeEscalation(claim.mockModel, claim.mockPrediction);
        return {
          ...claim,
          predicted: true,
          outcome: claim.mockPrediction,
          model: claim.mockModel,
          dataQuality: claim.mockDataQuality,
          escalation,
        };
      }),
    );
  }, []);

  const handlePredictOne = useCallback(
    (claimId: string) => {
      setPredictingIds((prev) => {
        if (prev.has(claimId)) return prev;
        const next = new Set(prev);
        next.add(claimId);
        return next;
      });

      const timerId = window.setTimeout(() => {
        if (!isMountedRef.current) return;
        applyClaimPrediction(claimId);
        setPredictingIds((prev) => {
          const next = new Set(prev);
          next.delete(claimId);
          return next;
        });
      }, 800);

      timersRef.current.push(timerId);
    },
    [applyClaimPrediction],
  );

  const filteredClaims = useMemo(() => {
    const filtered = claims.filter((claim) => {
      if (outcomeFilter === 'Not predicted') {
        if (claim.predicted) return false;
      } else if (outcomeFilter !== 'All') {
        if (!claim.predicted || claim.outcome !== outcomeFilter) return false;
      }

      if (escalationFilter === 'Escalated') {
        if (!claim.predicted || claim.escalation !== 'Escalated') return false;
      } else if (escalationFilter === 'Not escalated') {
        if (claim.predicted && claim.escalation === 'Escalated') return false;
      }

      return true;
    });

    const sorted = [...filtered].sort((a, b) => {
      if (sortBy === 'newest') {
        const diff = b.receivedTimestamp - a.receivedTimestamp;
        return diff !== 0 ? diff : a.id.localeCompare(b.id);
      }
      if (sortBy === 'oldest') {
        const diff = a.receivedTimestamp - b.receivedTimestamp;
        return diff !== 0 ? diff : a.id.localeCompare(b.id);
      }
      return a.id.localeCompare(b.id);
    });

    return sorted;
  }, [claims, outcomeFilter, escalationFilter, sortBy]);

  const handlePredictAll = useCallback(() => {
    if (isBatchPredicting) return;
    const unpredictedIds = filteredClaims
      .filter((c) => !c.predicted && !predictingIds.has(c.id))
      .map((c) => c.id);

    if (unpredictedIds.length === 0) return;

    setIsBatchPredicting(true);

    const runNext = (index: number) => {
      if (!isMountedRef.current) return;
      if (index >= unpredictedIds.length) {
        setIsBatchPredicting(false);
        return;
      }

      const targetId = unpredictedIds[index];
      setPredictingIds((prev) => {
        const next = new Set(prev);
        next.add(targetId);
        return next;
      });

      const timerId = window.setTimeout(() => {
        if (!isMountedRef.current) return;
        applyClaimPrediction(targetId);
        setPredictingIds((prev) => {
          const next = new Set(prev);
          next.delete(targetId);
          return next;
        });
        runNext(index + 1);
      }, 400);

      timersRef.current.push(timerId);
    };

    runNext(0);
  }, [isBatchPredicting, filteredClaims, predictingIds, applyClaimPrediction]);

  const handleExportCsv = useCallback(() => {
    const headers = [
      'Claim ID',
      'Claimant',
      'Received',
      'Status',
      'Outcome',
      'Escalation',
      'Model',
      'Data Quality',
    ];

    const rows = filteredClaims.map((claim) => [
      claim.id,
      claim.claimant,
      claim.received,
      claim.status,
      claim.predicted && claim.outcome ? claim.outcome : 'Not predicted',
      claim.predicted ? (claim.escalation ?? '—') : '—',
      claim.predicted && claim.model ? claim.model : '—',
      claim.predicted && claim.dataQuality ? claim.dataQuality : '—',
    ]);

    const csvContent = [headers, ...rows]
      .map((row) => row.map((cell) => escapeCsvCell(cell)).join(','))
      .join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'cap-claims.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }, [filteredClaims]);

  const handleOutcomeFilterChange = (value: OutcomeFilter) => {
    setOutcomeFilter(value);
    setCurrentPage(1);
  };

  const handleEscalationFilterChange = (value: EscalationFilter) => {
    setEscalationFilter(value);
    setCurrentPage(1);
  };

  const handleSortChange = (value: SortOption) => {
    setSortBy(value);
    setCurrentPage(1);
  };

  const handleResetFilters = () => {
    setOutcomeFilter('All');
    setEscalationFilter('All');
    setSortBy('newest');
    setCurrentPage(1);
  };

  const handleFeedbackSubmit = (category: FeedbackCategory, message: string) => {
    const timestamp = new Date().toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    });

    const newItem: FeedbackSubmission = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      category,
      message,
      claimId: selectedClaimId,
      timestamp,
    };

    setFeedbackList((prev) => [newItem, ...prev]);
  };

  return (
    <div className="min-h-screen h-screen flex flex-col bg-white text-[#111111]">
      <TopBar
        activePage={activePage}
        onNavigate={setActivePage}
        onOpenFeedback={() => setIsFeedbackOpen(true)}
      />

      <div className="flex-1 flex min-h-0">
        <Sidebar activePage={activePage} onNavigate={setActivePage} />

        <main className="flex-1 flex min-w-0 min-h-0">
          {activePage === 'claims' && (
            <ClaimsPage
              claims={claims}
              filteredClaims={filteredClaims}
              selectedClaimId={selectedClaimId}
              predictingIds={predictingIds}
              isBatchPredicting={isBatchPredicting}
              outcomeFilter={outcomeFilter}
              escalationFilter={escalationFilter}
              sortBy={sortBy}
              currentPage={currentPage}
              pageSize={PAGE_SIZE}
              onOutcomeFilterChange={handleOutcomeFilterChange}
              onEscalationFilterChange={handleEscalationFilterChange}
              onSortChange={handleSortChange}
              onResetFilters={handleResetFilters}
              onSelectClaim={setSelectedClaimId}
              onCloseDetail={() => setSelectedClaimId(null)}
              onPredictOne={handlePredictOne}
              onPredictAll={handlePredictAll}
              onExportCsv={handleExportCsv}
              onPageChange={setCurrentPage}
            />
          )}

          {activePage === 'reports' && <ReportsPage feedbackList={feedbackList} />}

          {activePage === 'settings' && <SettingsPage />}
        </main>
      </div>

      <FeedbackModal
        isOpen={isFeedbackOpen}
        onClose={() => setIsFeedbackOpen(false)}
        onSubmit={handleFeedbackSubmit}
      />
    </div>
  );
}
