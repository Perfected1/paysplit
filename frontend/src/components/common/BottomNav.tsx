import { NavLink } from 'react-router-dom';

const navItems = [
  { label: 'Home', icon: 'bi-house', path: '/dashboard' },
  { label: 'History', icon: 'bi-clock-history', path: '/history' },
  { label: 'Destination', icon: 'bi-credit-card', path: '/destination' },
  { label: 'Split Rules', icon: 'bi-sliders', path: '/split-rules' },
];

export default function BottomNav() {
  return (
    <nav className="bottom-nav">
      {navItems.map((item) => (
        <NavLink
          key={item.label}
          to={item.path}
          className={({ isActive }) =>
            `bottom-nav-item ${isActive ? 'active' : ''}`
          }
        >
          <i className={`bi ${item.icon}`} />
          <span>{item.label}</span>
        </NavLink>
      ))}
    </nav>
  );
}