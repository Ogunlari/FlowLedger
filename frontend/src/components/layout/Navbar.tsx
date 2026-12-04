import { useNavigate } from 'react-router-dom';
import Dropdown from '@/components/ui/Dropdown';
import { useAuth } from '@/hooks/useAuth';
import { initials } from '@/lib/formatters';
import { routePaths } from '@/routes/routePaths';

export interface NavbarProps {
  onMenuClick?: () => void;
}

export const Navbar = ({ onMenuClick }: NavbarProps) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const firstName = user?.name?.split(' ')[0];

  const handleLogout = () => {
    logout();
    navigate(routePaths.login, { replace: true });
  };

  return (
    <header className="navbar">
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <button className="menu-button" type="button" onClick={onMenuClick} aria-label="Open menu">
          ☰
        </button>
        <span style={{ fontSize: 14, fontWeight: 600 }}>
          {firstName ? `Welcome back, ${firstName}` : 'Welcome back'}
        </span>
      </div>

      <div className="navbar-user">
        <div className="navbar-avatar">{user ? initials(user.name) : '?'}</div>
        <div style={{ lineHeight: 1.2 }}>
          <div className="navbar-user-name">{user?.name ?? 'Account'}</div>
          <div className="navbar-user-email">{user?.email ?? ''}</div>
        </div>
        <Dropdown
          trigger={<span style={{ fontSize: 18, color: 'var(--color-muted)' }}>⌄</span>}
          items={[
            { label: 'Settings', onClick: () => navigate(routePaths.settings) },
            { label: 'Sign out', danger: true, onClick: handleLogout },
          ]}
        />
      </div>
    </header>
  );
};

export default Navbar;
