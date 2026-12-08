import { ChevronDown, ChevronLeft, ChevronRight, Loader2 } from 'lucide-react';
import {
  ClaimRecord,
  EscalationFilter,
  OutcomeFilter,
  SortOption,
} from '../types/claims';
import { ClaimDetailPanel } from './ClaimDetailPanel';

interface ClaimsPageProps {
  claims: ClaimRecord[];
  filteredClaims: ClaimRecord[];
  selectedClaimId: string | null;
  predictingIds: Set<string>;
  isBatchPredicting: boolean;
  outcomeFilter: OutcomeFilter;
  escalationFilter: EscalationFilter;
  sortBy: SortOption;
  currentPage: number;
  pageSize: number;
  onOutcomeFilterChange: (value: OutcomeFilter) => void;
  onEscalationFilterChange: (value: EscalationFilter) => void;
  onSortChange: (value: SortOption) => void;
  onResetFilters: () => void;
  onSelectClaim: (claimId: string) => void;
  onCloseDetail: () => void;
  onPredictOne: (claimId: string) => void;
  onPredictAll: () => void;
  onExportCsv: () => void;
  onPageChange: (page: number) => void;
}

export function ClaimsPage({
  filteredClaims,
  selectedClaimId,
  predictingIds,
  isBatchPredicting,
  outcomeFilter,
  escalationFilter,
  sortBy,
  currentPage,
  pageSize,
  onOutcomeFilterChange,
  onEscalationFilterChange,
  onSortChange,
  onResetFilters,
  onSelectClaim,
  onCloseDetail,
  onPredictOne,
  onPredictAll,
  onExportCsv,
  onPageChange,
}: ClaimsPageProps) {
  const totalCount = filteredClaims.length;
  const totalPages = Math.max(1, Math.ceil(totalCount / pageSize));
  const safePage = Math.min(currentPage, totalPages);
  const startIndex = (safePage - 1) * pageSize;
  const paginatedClaims = filteredClaims.slice(startIndex, startIndex + pageSize);

  const rangeStart = totalCount === 0 ? 0 : startIndex + 1;
  const rangeEnd = Math.min(startIndex + pageSize, totalCount);
  const rangeLabel = totalCount === 0 ? '0 of 0' : `${rangeStart}–${rangeEnd} of ${totalCount}`;

  const selectedClaim =
    selectedClaimId !== null
      ? filteredClaims.find((c) => c.id === selectedClaimId) ?? null
      : null;

  return (
    <div className="flex-1 flex flex-col min-w-0 bg-white overflow-hidden">
      {/* Header Row */}
      <div className="px-6 lg:px-8 pt-6 pb-4 flex flex-wrap items-center justify-between gap-4 shrink-0">
        <div className="flex items-baseline gap-2.5">
          <h1 className="text-[22px] font-bold tracking-tight text-[#111111]">
            Claim Results
          </h1>
          <span className="text-sm font-normal text-[#777777] tabular-nums">
            {totalCount}
          </span>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            disabled={isBatchPredicting}
            onClick={onPredictAll}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#B5122B] hover:bg-[#9A0F24] disabled:opacity-75 disabled:cursor-not-allowed text-white text-sm font-medium px-5 py-2 whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B5122B]"
          >
            {isBatchPredicting && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
            <span>{isBatchPredicting ? 'Predicting…' : 'Predict all'}</span>
          </button>

          <button
            type="button"
            onClick={onExportCsv}
            className="inline-flex items-center justify-center rounded-full bg-white border border-[#D4D4D4] text-[#111111] hover:bg-[#F5F5F5] text-sm font-medium px-5 py-2 whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]"
          >
            Export CSV
          </button>

          <button
            type="button"
            disabled
            aria-disabled="true"
            className="inline-flex items-center justify-center rounded-full bg-white border border-[#E5E5E5] text-[#A3A3A3] text-sm font-medium px-5 py-2 whitespace-nowrap shrink-0 cursor-not-allowed"
          >
            Export Excel
          </button>
        </div>
      </div>

      {/* Filter Row */}
      <div className="px-6 lg:px-8 pb-5 flex flex-wrap items-center gap-x-6 gap-y-3 shrink-0">
        <div className="flex items-center gap-2.5">
          <label htmlFor="filter-outcome" className="text-sm text-[#555555] whitespace-nowrap">
            Outcome
          </label>
          <div className="relative">
            <select
              id="filter-outcome"
              value={outcomeFilter}
              onChange={(e) => onOutcomeFilterChange(e.target.value as OutcomeFilter)}
              className="appearance-none bg-white border border-[#D4D4D4] hover:border-[#A3A3A3] focus:border-[#111111] focus:outline-none rounded-[6px] pl-3.5 pr-9 py-1.5 min-w-[140px] text-sm text-[#111111] cursor-pointer transition-colors duration-150"
            >
              <option value="All">All</option>
              <option value="Approved">Approved</option>
              <option value="Denied">Denied</option>
              <option value="Pending">Pending</option>
              <option value="Not predicted">Not predicted</option>
            </select>
            <ChevronDown
              className="w-4 h-4 text-[#555555] pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2"
              aria-hidden="true"
            />
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <label
            htmlFor="filter-escalation"
            className="text-sm text-[#555555] whitespace-nowrap"
          >
            Escalation
          </label>
          <div className="relative">
            <select
              id="filter-escalation"
              value={escalationFilter}
              onChange={(e) =>
                onEscalationFilterChange(e.target.value as EscalationFilter)
              }
              className="appearance-none bg-white border border-[#D4D4D4] hover:border-[#A3A3A3] focus:border-[#111111] focus:outline-none rounded-[6px] pl-3.5 pr-9 py-1.5 min-w-[140px] text-sm text-[#111111] cursor-pointer transition-colors duration-150"
            >
              <option value="All">All</option>
              <option value="Escalated">Escalated</option>
              <option value="Not escalated">Not escalated</option>
            </select>
            <ChevronDown
              className="w-4 h-4 text-[#555555] pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2"
              aria-hidden="true"
            />
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <label htmlFor="sort-claims" className="text-sm text-[#555555] whitespace-nowrap">
            Sort
          </label>
          <div className="relative">
            <select
              id="sort-claims"
              value={sortBy}
              onChange={(e) => onSortChange(e.target.value as SortOption)}
              className="appearance-none bg-white border border-[#D4D4D4] hover:border-[#A3A3A3] focus:border-[#111111] focus:outline-none rounded-[6px] pl-3.5 pr-9 py-1.5 min-w-[175px] text-sm text-[#111111] cursor-pointer transition-colors duration-150"
            >
              <option value="newest">Received · newest</option>
              <option value="oldest">Received · oldest</option>
              <option value="claimId">Claim ID</option>
            </select>
            <ChevronDown
              className="w-4 h-4 text-[#555555] pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2"
              aria-hidden="true"
            />
          </div>
        </div>
      </div>

      {/* Main Split: Table + Optional Detail Panel */}
      <div className="flex-1 flex min-h-0 border-t border-[#E5E5E5]">
        <div className="flex-1 flex flex-col min-w-0">
          <div className="flex-1 overflow-auto">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="bg-[#F5F5F5] border-b border-[#E5E5E5] text-[13px] font-medium text-[#777777]">
                  <th className="py-3.5 pl-6 lg:pl-8 pr-4 font-medium whitespace-nowrap">
                    Claim ID
                  </th>
                  <th className="py-3.5 px-4 font-medium whitespace-nowrap">Claimant</th>
                  <th className="py-3.5 px-4 font-medium whitespace-nowrap">Received</th>
                  <th className="py-3.5 px-4 font-medium whitespace-nowrap">Status</th>
                  <th className="py-3.5 px-4 font-medium whitespace-nowrap">Outcome</th>
                  <th className="py-3.5 px-4 font-medium whitespace-nowrap">
                    Escalation
                  </th>
                  <th className="py-3.5 px-4 font-medium whitespace-nowrap">Model</th>
                  <th className="py-3.5 px-4 font-medium whitespace-nowrap">
                    Data Quality
                  </th>
                  <th className="py-3.5 pl-4 pr-6 lg:pr-8 font-medium whitespace-nowrap">
                    Predict
                  </th>
                </tr>
              </thead>
              <tbody>
                {paginatedClaims.length === 0 ? (
                  <tr>
                    <td colSpan={9} className="py-16 px-6 text-center">
                      <p className="text-sm text-[#777777]">
                        No claims match the current filters.
                      </p>
                      <button
                        type="button"
                        onClick={onResetFilters}
                        className="mt-3 text-sm font-medium text-[#B5122B] hover:underline cursor-pointer"
                      >
                        Reset filters
                      </button>
                    </td>
                  </tr>
                ) : (
                  paginatedClaims.map((claim) => {
                    const isSelected = claim.id === selectedClaimId;
                    const isPredicting = predictingIds.has(claim.id);
                    const isEscalated =
                      claim.predicted && claim.escalation === 'Escalated';

                    return (
                      <tr
                        key={claim.id}
                        onClick={() => onSelectClaim(claim.id)}
                        className={`relative border-b border-[#E5E5E5] text-sm transition-colors duration-100 cursor-pointer ${
                          isSelected
                            ? 'bg-[#F5F5F5]'
                            : 'bg-white hover:bg-[#F5F5F5]'
                        }`}
                      >
                        <td className="relative py-4 pl-6 lg:pl-8 pr-4 tabular-nums text-[#111111] whitespace-nowrap">
                          {(isSelected || isEscalated) && (
                            <span
                              className={`absolute left-0 w-[3px] bg-[#B5122B] ${
                                isSelected ? 'top-0 bottom-0' : 'top-2 bottom-2'
                              }`}
                              aria-hidden="true"
                            />
                          )}
                          {claim.id}
                        </td>
                        <td className="py-4 px-4 text-[#111111]">{claim.claimant}</td>
                        <td className="py-4 px-4 tabular-nums text-[#111111]">
                          {claim.received}
                        </td>
                        <td className="py-4 px-4 text-[#111111] whitespace-nowrap">
                          {claim.status}
                        </td>
                        <td className="py-4 px-4 whitespace-nowrap">
                          {claim.predicted && claim.outcome ? (
                            <span className="font-semibold text-[#111111]">
                              {claim.outcome}
                            </span>
                          ) : (
                            <span className="text-[#777777]">Not predicted</span>
                          )}
                        </td>
                        <td className="py-4 px-4 whitespace-nowrap">
                          {isEscalated ? (
                            <span className="inline-flex items-center gap-1.5 text-[#B5122B]">
                              <span
                                className="w-1.5 h-1.5 rounded-full bg-[#B5122B]"
                                aria-hidden="true"
                              />
                              Escalated
                            </span>
                          ) : (
                            <span className="text-[#777777]">—</span>
                          )}
                        </td>
                        <td className="py-4 px-4 whitespace-nowrap">
                          {claim.predicted && claim.model ? (
                            <span className="text-[#111111]">{claim.model}</span>
                          ) : (
                            <span className="text-[#777777]">—</span>
                          )}
                        </td>
                        <td className="py-4 px-4 whitespace-nowrap">
                          {claim.predicted && claim.dataQuality ? (
                            <span className="text-[#111111]">{claim.dataQuality}</span>
                          ) : (
                            <span className="text-[#777777]">—</span>
                          )}
                        </td>
                        <td className="py-4 pl-4 pr-6 lg:pr-8 whitespace-nowrap">
                          {isPredicting ? (
                            <span
                              className="inline-flex items-center text-[#B5122B]"
                              aria-label="Predicting claim outcome"
                            >
                              <Loader2 className="w-4 h-4 animate-spin" />
                            </span>
                          ) : !claim.predicted ? (
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                onPredictOne(claim.id);
                              }}
                              className="text-sm font-semibold text-[#111111] hover:text-[#B5122B] cursor-pointer transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B5122B]"
                            >
                              Predict
                            </button>
                          ) : null}
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>

          {/* Table Footer */}
          <div className="border-t border-[#E5E5E5] px-6 lg:px-8 py-3.5 flex items-center justify-between gap-4 bg-white shrink-0">
            <div className="flex items-center gap-2.5 text-sm text-[#777777] tabular-nums">
              <span>{rangeLabel}</span>
              <span aria-hidden="true" className="text-[#CCCCCC]">
                ·
              </span>
              <span className="text-xs text-[#999999]">Demo data</span>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                aria-label="Previous page"
                disabled={safePage <= 1}
                onClick={() => onPageChange(safePage - 1)}
                className="w-8 h-8 rounded-full border border-[#E5E5E5] flex items-center justify-center text-[#555555] hover:bg-[#F5F5F5] disabled:text-[#CCCCCC] disabled:hover:bg-white disabled:cursor-not-allowed cursor-pointer transition-colors duration-150"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                aria-label="Next page"
                disabled={safePage >= totalPages}
                onClick={() => onPageChange(safePage + 1)}
                className="w-8 h-8 rounded-full border border-[#E5E5E5] flex items-center justify-center text-[#555555] hover:bg-[#F5F5F5] disabled:text-[#CCCCCC] disabled:hover:bg-white disabled:cursor-not-allowed cursor-pointer transition-colors duration-150"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {selectedClaim && (
          <ClaimDetailPanel
            claim={selectedClaim}
            isPredicting={predictingIds.has(selectedClaim.id)}
            onClose={onCloseDetail}
            onPredictAgain={onPredictOne}
          />
        )}
      </div>
    </div>
  );
}
