import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <section className="not-found">
      <span className="eyebrow">Out Of The Ground</span>
      <h1>404</h1>
      <p>This page is outside the boundary. Let&apos;s take you back to the pitch.</p>
      <Link to="/" className="btn btn-gold">
        <ArrowLeft size={17} /> Back To Home
      </Link>
    </section>
  );
}
