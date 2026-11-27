import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Home } from 'lucide-react';

export const NotFoundPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div style={{ maxWidth: 600, margin: '100px auto', padding: '0 20px', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16 }}>
      <span style={{ fontSize: 72, fontWeight: 900, color: 'var(--coral)', lineHeight: 1 }}>
        404
      </span>
      <h1 style={{ margin: 0, fontSize: 24, fontWeight: 700, color: 'var(--text)' }}>
        Lesson Not Found
      </h1>
      <p style={{ color: 'var(--text-muted)', fontSize: 15, margin: '8px 0 16px' }}>
        The topic or algorithm you are looking for does not exist in our curriculum.
      </p>
      <button
        onClick={() => navigate('/')}
        className="btn-coral"
      >
        <Home size={16} />
        <span>Return to Course</span>
      </button>
    </div>
  );
};

export default NotFoundPage;
