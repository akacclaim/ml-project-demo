import { Loader2, X } from 'lucide-react';
import { ClaimRecord } from '../types/claims';

interface ClaimDetailPanelProps {
  claim: ClaimRecord;
  isPredicting: boolean;
  onClose: () => void;
  onPredictAgain: (claimId: string) => void;
}

export function ClaimDetailPanel({
  claim,
  isPredicting,
  onClose,
  onPredictAgain,
}: ClaimDetailPanelProps) {
  const rows: { label: string; value: string; muted?: boolean }[] = [
    { label: 'Claim ID', value: claim.id },
    { label: 'Claimant', value: claim.claimant },
    { label: 'Received', value: claim.received },
    { label: 'Status', value: claim.status },
    {
      label: 'Prediction',
      value: claim.predicted && claim.outcome ? claim.outcome : 'Not predicted',
      muted: !claim.predicted,
    },
    {
      label: 'Model used',
      value: claim.predicted && claim.model ? claim.model : '—',
      muted: !claim.predicted,
    },
    {
      label: 'Data quality',
      value: claim.predicted && claim.dataQuality ? claim.dataQuality : '—',
      muted: !claim.predicted,
    },
    {
      label: 'Escalation',
      value: claim.predicted ? (claim.escalation ?? '—') : '—',
      muted: !claim.predicted || !claim.escalation,
    },
  ];

  const isEscalated = claim.predicted && claim.escalation === 'Escalated';

  return (
    <aside
      aria-label={`Details for claim ${claim.id}`}
      className="fixed inset-y-0 right-0 top-16 z-30 w-full max-w-[550px] bg-white border-l border-[#E5E5E5] shadow-xl lg:static lg:inset-auto lg:z-auto lg:shadow-none lg:w-[440px] xl:w-[550px] shrink-0 flex flex-col overflow-y-auto"
    >
      <div className="px-7 py-5 border-b border-[#E5E5E5] flex items-start justify-between gap-4">
        <div className="min-w-0">
          <h2 className="text-[19px] font-bold text-[#111111] tabular-nums leading-snug">
            {claim.id}
          </h2>
          <p className="text-sm text-[#777777] mt-0.5 truncate">{claim.claimant}</p>
        </div>

        <div className="flex items-center gap-4 shrink-0 pt-0.5">
          {isEscalated && (
            <span className="text-sm font-medium text-[#B5122B] whitespace-nowrap">
              Escalated
            </span>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close detail panel"
            className="p-1 -mr-1 text-[#444444] hover:text-[#111111] rounded-full hover:bg-[#F5F5F5] cursor-pointer transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#B5122B]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      <dl className="px-7 divide-y divide-[#E5E5E5] border-b border-[#E5E5E5]">
        {rows.map((row) => (
          <div
            key={row.label}
            className="py-3.5 flex items-center justify-between gap-4 text-sm"
          >
            <dt className="text-[#777777] shrink-0">{row.label}</dt>
            <dd
              className={`text-right tabular-nums ${
                row.muted ? 'text-[#777777]' : 'text-[#111111]'
              }`}
            >
              {row.value}
            </dd>
          </div>
        ))}
      </dl>

      <div className="px-7 py-5">
        <div className="flex items-center justify-between gap-4">
          <h3 className="text-[15px] font-bold text-[#111111]">Warnings</h3>
          <button
            type="button"
            disabled={isPredicting}
            onClick={() => onPredictAgain(claim.id)}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#B5122B] hover:bg-[#9A0F24] disabled:opacity-65 disabled:cursor-not-allowed text-white text-sm font-medium px-5 py-2 whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B5122B]"
          >
            {isPredicting && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
            <span>{claim.predicted ? 'Predict again' : 'Predict'}</span>
          </button>
        </div>

        <p className="mt-3 text-sm text-[#777777]">No warnings.</p>
      </div>
    </aside>
  );
}
