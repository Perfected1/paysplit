
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AuthLayout from '../components/common/AuthLayout';

const notifications = [
  {
    day: 'Today',
    title: 'Salary Received',
    description: 'Talent nation credited your wallet with ₦47,500',
    icon: 'bi-wallet2',
    color: 'blue',
    status: 'unread',
  },
  {
    day: 'Today',
    title: 'Wallet Created',
    description: 'You just created an Emergency Wallet',
    icon: 'bi-wallet2',
    color: 'red',
    status: 'unread',
  },
  {
    day: 'Today',
    title: 'Wallet Created',
    description: 'You just created an Emergency Wallet',
    icon: 'bi-wallet2',
    color: 'sky',
    status: 'read',
  },
  {
    day: 'Yesterday',
    title: 'Split Rule Created',
    description: 'You created a split Rule - Rental',
    icon: 'bi-wallet2',
    color: 'blue',
    status: 'read',
  },
];

export default function Notifications() {
  const navigate = useNavigate();
  const [filter, setFilter] = useState('All');

  const filtered = notifications.filter((item) => {
    if (filter === 'Unread') return item.status === 'unread';
    if (filter === 'Read') return item.status === 'read';
    return true;
  });

  return (
    <AuthLayout className="notifications-screen">
      <header className="notifications-header">
        <button
          className="notifications-back"
          onClick={() => navigate(-1)}
          aria-label="Go back"
        >
          <i className="bi bi-arrow-left" />
        </button>
        <h1>Notifications</h1>
      </header>

      <div className="notification-filters">
        {['All', 'Unread', 'Read'].map((item) => (
          <button
            key={item}
            className={filter === item ? 'selected' : ''}
            onClick={() => setFilter(item)}
          >
            {item}
          </button>
        ))}
      </div>

      <section className="notification-list">
        {['Today', 'Yesterday'].map((day) => {
          const items = filtered.filter((item) => item.day === day);
          if (!items.length) return null;

          return (
            <div className="notification-day" key={day}>
              <h2>{day}</h2>

              {items.map((item, index) => (
                <article className="notification-item" key={`${day}-${index}`}>
                  <span className={`notification-icon ${item.color}`}>
                    <i className={`bi ${item.icon}`} />
                  </span>
                  <div>
                    <strong>{item.title}</strong>
                    <p>{item.description}</p>
                  </div>
                </article>
              ))}
            </div>
          );
        })}

        {filtered.length === 0 && (
          <p className="notification-empty">No notifications to display.</p>
        )}
      </section>
    </AuthLayout>
  );
}
