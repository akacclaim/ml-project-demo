import { NavPage } from '../types/claims';

interface SidebarProps {
  activePage: NavPage;
  onNavigate: (page: NavPage) => void;
}

const SIDEBAR_ITEMS: { id: NavPage; label: string }[] = [
  { id: 'claims', label: 'Claims' },
  { id: 'reports', label: 'Reports' },
  { id: 'settings', label: 'Settings' },
];

export function Sidebar({ activePage, onNavigate }: SidebarProps) {
  return (
    <aside
      className="hidden md:flex flex-col w-[220px] lg:w-[260px] xl:w-[290px] bg-white border-r border-[#E5E5E5] shrink-0 pt-2"
      aria-label="Sidebar navigation"
    >
      <nav className="flex flex-col">
        {SIDEBAR_ITEMS.map((item) => {
          const isActive = activePage === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`relative w-full text-left px-6 py-3.5 text-sm whitespace-nowrap cursor-pointer transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#B5122B] ${
                isActive
                  ? 'text-[#B5122B] font-medium bg-white'
                  : 'text-[#555555] font-normal hover:text-[#111111] hover:bg-[#FAFAFA]'
              }`}
            >
              {isActive && (
                <span
                  className="absolute left-0 top-0 bottom-0 w-[3px] bg-[#B5122B]"
                  aria-hidden="true"
                />
              )}
              {item.label}
            </button>
          );
        })}
      </nav>
    </aside>
  );
}
