import React from 'react';
import { Trophy, Award, Zap, Flame, Star, CheckCircle2, ShieldCheck, Target } from 'lucide-react';
import { useProgress } from '../context/ProgressContext';
import { TOTAL_LESSONS } from '../data/chapters';

export const AchievementsPage: React.FC = () => {
  const { progress, completedCount } = useProgress();

  const achievementsList = [
    {
      id: 'first-step',
      title: 'First Step',
      desc: 'Complete your first algorithm lesson',
      icon: <Award size={20} color="#ef6f55" />,
      unlocked: completedCount >= 1,
    },
    {
      id: 'foundations-master',
      title: 'Foundations Scholar',
      desc: 'Complete all 4 lessons in Chapter 01 Foundations',
      icon: <ShieldCheck size={20} color="#60a5fa" />,
      unlocked: completedCount >= 4,
    },
    {
      id: 'arrays-conqueror',
      title: 'Array Master',
      desc: 'Complete 10 lessons across Arrays & Strings',
      icon: <Target size={20} color="#facc15" />,
      unlocked: completedCount >= 14,
    },
    {
      id: 'streak-3',
      title: 'On a Roll',
      desc: 'Maintain a 3-day learning streak',
      icon: <Flame size={20} color="#f97316" />,
      unlocked: progress.streakDays >= 3,
    },
    {
      id: 'halfway-there',
      title: 'Halfway Mark',
      desc: 'Complete 43 lessons — halfway through the curriculum!',
      icon: <Star size={20} color="#a855f7" />,
      unlocked: completedCount >= 43,
    },
    {
      id: 'algo-grandmaster',
      title: 'Algorithm Grandmaster',
      desc: 'Complete all 86 lessons across all 14 chapters',
      icon: <Trophy size={20} color="#ef6f55" />,
      unlocked: completedCount >= TOTAL_LESSONS,
    },
  ];

  return (
    <div style={{ maxWidth: 900, margin: '0 auto', padding: '36px 20px 80px', display: 'flex', flexDirection: 'column', gap: 32 }}>
      <div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'var(--coral)', fontWeight: 700, fontSize: 13, textTransform: 'uppercase', marginBottom: 8 }}>
          <Trophy size={16} />
          <span>Milestones</span>
        </div>
        <h1 style={{ margin: 0, fontSize: 32, fontWeight: 900, color: 'var(--text)' }}>
          Learning Achievements
        </h1>
        <p style={{ color: 'var(--text-muted)', margin: '8px 0 0', fontSize: 15 }}>
          Track your badges, streaks, and curriculum mastery as you level up your algorithmic skills.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {achievementsList.map((a) => (
          <div
            key={a.id}
            style={{
              background: 'var(--bg-card)',
              border: a.unlocked ? '1px solid var(--border)' : '1px dashed var(--border)',
              borderRadius: 12,
              padding: '20px',
              display: 'flex',
              alignItems: 'center',
              gap: 16,
              opacity: a.unlocked ? 1 : 0.6,
            }}
          >
            <div
              style={{
                width: 44,
                height: 44,
                borderRadius: 10,
                background: a.unlocked ? 'rgba(239,111,85,0.1)' : 'var(--bg-overlay)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              {a.icon}
            </div>

            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <h3 style={{ margin: 0, fontSize: 16, fontWeight: 700, color: 'var(--text)' }}>
                  {a.title}
                </h3>
                {a.unlocked && (
                  <CheckCircle2 size={14} style={{ color: '#4ade80' }} />
                )}
              </div>
              <p style={{ margin: '4px 0 0', fontSize: 13, color: 'var(--text-muted)' }}>
                {a.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AchievementsPage;
