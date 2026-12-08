import { FeedbackSubmission } from '../types/claims';

interface ReportsPageProps {
  feedbackList: FeedbackSubmission[];
}

export function ReportsPage({ feedbackList }: ReportsPageProps) {
  return (
    <div className="flex-1 flex flex-col min-w-0 bg-white overflow-auto">
      <div className="px-6 lg:px-8 pt-6 pb-4">
        <div className="flex items-baseline gap-2.5">
          <h1 className="text-[22px] font-bold tracking-tight text-[#111111]">
            Reports
          </h1>
          {feedbackList.length > 0 && (
            <span className="text-sm font-normal text-[#777777] tabular-nums">
              {feedbackList.length}
            </span>
          )}
        </div>
      </div>

      {feedbackList.length === 0 ? (
        <div className="px-6 lg:px-8 pt-2">
          <p className="text-sm text-[#777777]">No feedback yet.</p>
        </div>
      ) : (
        <div className="border-t border-[#E5E5E5] overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="bg-[#F5F5F5] border-b border-[#E5E5E5] text-[13px] font-medium text-[#777777]">
                <th className="py-3.5 pl-6 lg:pl-8 pr-4 font-medium whitespace-nowrap">
                  Time
                </th>
                <th className="py-3.5 px-4 font-medium whitespace-nowrap">
                  Category
                </th>
                <th className="py-3.5 px-4 font-medium whitespace-nowrap">
                  Claim
                </th>
                <th className="py-3.5 pl-4 pr-6 lg:pr-8 font-medium whitespace-nowrap">
                  Message
                </th>
              </tr>
            </thead>
            <tbody>
              {feedbackList.map((item) => (
                <tr
                  key={item.id}
                  className="border-b border-[#E5E5E5] text-sm hover:bg-[#F5F5F5] transition-colors duration-100"
                >
                  <td className="py-4 pl-6 lg:pl-8 pr-4 tabular-nums text-[#777777] whitespace-nowrap">
                    {item.timestamp}
                  </td>
                  <td className="py-4 px-4 font-medium text-[#111111] whitespace-nowrap">
                    {item.category}
                  </td>
                  <td className="py-4 px-4 tabular-nums text-[#111111] whitespace-nowrap">
                    {item.claimId ?? <span className="text-[#777777]">—</span>}
                  </td>
                  <td className="py-4 pl-4 pr-6 lg:pr-8 text-[#111111] max-w-2xl">
                    {item.message}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
