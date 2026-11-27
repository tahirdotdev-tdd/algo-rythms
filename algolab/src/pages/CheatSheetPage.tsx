import React from 'react';
import { FileText, Check, AlertCircle } from 'lucide-react';

export const CheatSheetPage: React.FC = () => {
  const dataStructures = [
    { name: 'Array', access: 'O(1)', search: 'O(n)', insert: 'O(n)', delete: 'O(n)', space: 'O(n)' },
    { name: 'Dynamic Array', access: 'O(1)', search: 'O(n)', insert: 'O(1)*', delete: 'O(n)', space: 'O(n)' },
    { name: 'Singly Linked List', access: 'O(n)', search: 'O(n)', insert: 'O(1)', delete: 'O(1)', space: 'O(n)' },
    { name: 'Doubly Linked List', access: 'O(n)', search: 'O(n)', insert: 'O(1)', delete: 'O(1)', space: 'O(n)' },
    { name: 'Stack', access: 'O(n)', search: 'O(n)', insert: 'O(1)', delete: 'O(1)', space: 'O(n)' },
    { name: 'Queue', access: 'O(n)', search: 'O(n)', insert: 'O(1)', delete: 'O(1)', space: 'O(n)' },
    { name: 'Hash Table', access: 'N/A', search: 'O(1)*', insert: 'O(1)*', delete: 'O(1)*', space: 'O(n)' },
    { name: 'Binary Search Tree', access: 'O(log n)', search: 'O(log n)', insert: 'O(log n)', delete: 'O(log n)', space: 'O(n)' },
    { name: 'AVL Tree (Self-balancing)', access: 'O(log n)', search: 'O(log n)', insert: 'O(log n)', delete: 'O(log n)', space: 'O(n)' },
    { name: 'Binary Heap', access: 'N/A', search: 'O(n)', insert: 'O(log n)', delete: 'O(log n)', space: 'O(n)' },
  ];

  const sortingAlgorithms = [
    { name: 'Quick Sort', best: 'O(n log n)', avg: 'O(n log n)', worst: 'O(n²)', space: 'O(log n)' },
    { name: 'Merge Sort', best: 'O(n log n)', avg: 'O(n log n)', worst: 'O(n log n)', space: 'O(n)' },
    { name: 'Heap Sort', best: 'O(n log n)', avg: 'O(n log n)', worst: 'O(n log n)', space: 'O(1)' },
    { name: 'Insertion Sort', best: 'O(n)', avg: 'O(n²)', worst: 'O(n²)', space: 'O(1)' },
    { name: 'Selection Sort', best: 'O(n²)', avg: 'O(n²)', worst: 'O(n²)', space: 'O(1)' },
    { name: 'Bubble Sort', best: 'O(n)', avg: 'O(n²)', worst: 'O(n²)', space: 'O(1)' },
  ];

  const getBadgeStyle = (val: string) => {
    if (val === 'O(1)' || val === 'O(1)*') return { background: 'rgba(74,222,128,0.15)', color: '#4ade80' };
    if (val.includes('log n')) return { background: 'rgba(96,165,250,0.15)', color: '#60a5fa' };
    if (val === 'O(n)') return { background: 'rgba(250,204,21,0.15)', color: '#facc15' };
    if (val.includes('n²')) return { background: 'rgba(248,113,113,0.15)', color: '#f87171' };
    return { background: 'rgba(255,255,255,0.08)', color: 'var(--text-muted)' };
  };

  return (
    <div style={{ maxWidth: 1100, margin: '0 auto', padding: '36px 20px 80px', display: 'flex', flexDirection: 'column', gap: 32 }}>
      <div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'var(--coral)', fontWeight: 700, fontSize: 13, textTransform: 'uppercase', marginBottom: 8 }}>
          <FileText size={16} />
          <span>Quick Reference</span>
        </div>
        <h1 style={{ margin: 0, fontSize: 32, fontWeight: 900, color: 'var(--text)' }}>
          Big-O Complexity Cheat Sheet
        </h1>
        <p style={{ color: 'var(--text-muted)', margin: '8px 0 0', fontSize: 15 }}>
          Time and space complexity bounds for all core data structures and sorting algorithms taught in Algorythms.
        </p>
      </div>

      {/* Data Structures Table */}
      <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 12, overflow: 'hidden' }}>
        <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--border)', fontWeight: 700, fontSize: 16 }}>
          Data Structure Operations
        </div>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: 13 }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--border)', color: 'var(--text-faint)' }}>
                <th style={{ padding: '12px 16px' }}>Data Structure</th>
                <th style={{ padding: '12px 16px' }}>Access</th>
                <th style={{ padding: '12px 16px' }}>Search</th>
                <th style={{ padding: '12px 16px' }}>Insertion</th>
                <th style={{ padding: '12px 16px' }}>Deletion</th>
                <th style={{ padding: '12px 16px' }}>Space</th>
              </tr>
            </thead>
            <tbody>
              {dataStructures.map((ds, idx) => (
                <tr key={idx} style={{ borderBottom: idx < dataStructures.length - 1 ? '1px solid var(--border-soft)' : 'none' }}>
                  <td style={{ padding: '12px 16px', fontWeight: 600, color: 'var(--text)' }}>{ds.name}</td>
                  {['access', 'search', 'insert', 'delete', 'space'].map((col) => {
                    const val = (ds as any)[col];
                    const badge = getBadgeStyle(val);
                    return (
                      <td key={col} style={{ padding: '12px 16px' }}>
                        <span style={{ ...badge, padding: '2px 8px', borderRadius: 4, fontFamily: 'var(--font-mono, monospace)', fontWeight: 600, fontSize: 12 }}>
                          {val}
                        </span>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Sorting Algorithms Table */}
      <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 12, overflow: 'hidden' }}>
        <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--border)', fontWeight: 700, fontSize: 16 }}>
          Sorting Algorithms
        </div>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: 13 }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--border)', color: 'var(--text-faint)' }}>
                <th style={{ padding: '12px 16px' }}>Algorithm</th>
                <th style={{ padding: '12px 16px' }}>Best Time</th>
                <th style={{ padding: '12px 16px' }}>Average Time</th>
                <th style={{ padding: '12px 16px' }}>Worst Time</th>
                <th style={{ padding: '12px 16px' }}>Worst Space</th>
              </tr>
            </thead>
            <tbody>
              {sortingAlgorithms.map((algo, idx) => (
                <tr key={idx} style={{ borderBottom: idx < sortingAlgorithms.length - 1 ? '1px solid var(--border-soft)' : 'none' }}>
                  <td style={{ padding: '12px 16px', fontWeight: 600, color: 'var(--text)' }}>{algo.name}</td>
                  {['best', 'avg', 'worst', 'space'].map((col) => {
                    const val = (algo as any)[col];
                    const badge = getBadgeStyle(val);
                    return (
                      <td key={col} style={{ padding: '12px 16px' }}>
                        <span style={{ ...badge, padding: '2px 8px', borderRadius: 4, fontFamily: 'var(--font-mono, monospace)', fontWeight: 600, fontSize: 12 }}>
                          {val}
                        </span>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default CheatSheetPage;
