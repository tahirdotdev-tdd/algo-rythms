import React from 'react';
import type { StepTag } from '../../types';

interface StepTagProps {
  tag: StepTag;
  className?: string;
}

/** Maps each StepTag to its CSS class defined in index.css */
const tagClassMap: Record<StepTag, string> = {
  SETUP:   'tag-setup',
  COMPARE: 'tag-compare',
  SWAP:    'tag-swap',
  MOVE:    'tag-move',
  VISIT:   'tag-visit',
  PUSH:    'tag-push',
  POP:     'tag-pop',
  FOUND:   'tag-found',
  RECURSE: 'tag-recurse',
  RETURN:  'tag-return',
  DONE:    'tag-done',
  GROW:    'tag-grow',
  INSERT:  'tag-insert',
  DELETE:  'tag-delete',
  MERGE:   'tag-merge',
  SPLIT:   'tag-split',
  HASH:    'tag-hash',
  ENQUEUE: 'tag-enqueue',
  DEQUEUE: 'tag-dequeue',
  HEAPIFY: 'tag-heapify',
  RELAX:   'tag-relax',
  DP:      'tag-dp',
  BIT:     'tag-bit',
  INFO:    'tag-info',
};

export default function StepTagBadge({ tag, className }: StepTagProps) {
  const cls = tagClassMap[tag] ?? 'tag-info';
  return (
    <span
      className={`pill ${cls}${className ? ` ${className}` : ''}`}
      aria-label={`Step type: ${tag}`}
    >
      {tag}
    </span>
  );
}
