
import { Link } from 'react-router-dom';

interface Props {
  to?: string;
  label?: string;
}

export default function BackButton({ to = '/', label = 'Back' }: Props) {
  return (
    <Link to={to} className="back-button" aria-label={label}>
      <i className="bi bi-arrow-left" />
    </Link>
  );
}
