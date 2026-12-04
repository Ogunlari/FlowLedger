import { NavLink } from 'react-router-dom';
import { NAV_ITEMS } from '@/lib/constants';

export interface SidebarProps {
  open?: boolean;
  onNavigate?: () => void;
}

export const Sidebar = ({ open = false, onNavigate }: SidebarProps) => (
  <aside className={`sidebar ${open ? 'open' : ''}`.trim()}>
    <div className="sidebar-brand">
      <span className="sidebar-logo">F</span>
      <span>FlowLedger</span>
    </div>

    <nav className="sidebar-nav" aria-label="Main navigation">
      <span className="sidebar-section-label">Menu</span>
      {NAV_ITEMS.map((item) => (
        <NavLink
          key={item.path}
          to={item.path}
          end={item.path === '/'}
          className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`.trim()}
          onClick={onNavigate}
        >
          <span className="sidebar-icon" aria-hidden="true">
            {item.icon}
          </span>
          {item.label}
        </NavLink>
      ))}
    </nav>

    <div className="sidebar-footer">
      <span>© {new Date().getFullYear()} FlowLedger</span>
    </div>
  </aside>
);

export default Sidebar;
