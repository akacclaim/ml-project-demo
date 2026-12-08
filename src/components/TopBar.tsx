import { NavPage } from '../types/claims';

interface TopBarProps {
  activePage: NavPage;
  onNavigate: (page: NavPage) => void;
  onOpenFeedback: () => void;
}

const NAV_ITEMS: { id: NavPage; label: string }[] = [
  { id: 'claims', label: 'Claims' },
  { id: 'reports', label: 'Reports' },
  { id: 'settings', label: 'Settings' },
];

export function TopBar({ activePage, onNavigate, onOpenFeedback }: TopBarProps) {
  return (
    <header className="h-16 bg-[#111111] text-white px-6 flex items-center justify-between shrink-0 z-20">
      <div className="flex items-center gap-8 h-full">
        <button
          type="button"
          onClick={() => onNavigate('claims')}
          className="text-[16px] font-bold tracking-tight text-white whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
        >
          acclaim | CAP
        </button>

        <nav className="flex items-center gap-6 h-full" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => {
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative h-full px-1 flex items-center text-sm font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-white ${
                  isActive ? 'text-white' : 'text-white/80 hover:text-white'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#B5122B]"
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </nav>
      </div>

      <div className="flex items-center gap-5 shrink-0">
        <button
          type="button"
          onClick={onOpenFeedback}
          className="px-3.5 py-1.5 text-sm font-medium text-white border border-white/45 hover:border-white hover:bg-white/10 rounded-[4px] whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          Feedback
        </button>
        <span className="text-sm font-normal text-white whitespace-nowrap shrink-0 hidden sm:inline">
          K. Sharma
        </span>
      </div>
    </header>
  );
}
