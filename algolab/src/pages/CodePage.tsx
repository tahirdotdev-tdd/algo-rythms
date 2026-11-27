import React from 'react';
import { Code2, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const CodePage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div style={{ maxWidth: 800, margin: '80px auto', padding: '0 20px', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 20 }}>
      <div
        style={{
          width: 56,
          height: 56,
          borderRadius: 14,
          background: 'rgba(239,111,85,0.1)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'var(--coral)',
        }}
      >
        <Code2 size={28} />
      </div>

      <div style={{ display: 'inline-flex', padding: '4px 12px', borderRadius: 999, background: 'rgba(239,111,85,0.15)', color: 'var(--coral)', fontSize: 12, fontWeight: 700 }}>
        PRODUCTION IMPLEMENTATIONS
      </div>

      <h1 style={{ margin: 0, fontSize: 32, fontWeight: 900, color: 'var(--text)' }}>
        Code Repository & Playground
      </h1>

      <p style={{ color: 'var(--text-muted)', fontSize: 16, lineHeight: 1.6, maxWidth: 560 }}>
        Interactive TypeScript & Python production implementations for all 86 algorithms are integrated directly inside each lesson's step walkthrough!
      </p>

      <button
        onClick={() => navigate('/learn/big-o-notation')}
        className="btn-coral"
        style={{ marginTop: 12 }}
      >
        <span>Explore Lesson Implementations</span>
        <ArrowRight size={16} />
      </button>
    </div>
  );
};

export default CodePage;
