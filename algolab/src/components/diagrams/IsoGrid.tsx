import React from 'react';
import { isoGrid } from '../../utils/iso';

interface IsoGridProps {
  cols: number;
  rows: number;
  strokeColor?: string;
  strokeWidth?: number;
}

const IsoGrid: React.FC<IsoGridProps> = ({
  cols,
  rows,
  strokeColor = 'var(--iso-grid-line, rgba(100,100,120,0.15))',
  strokeWidth = 0.75,
}) => {
  const gridPath = React.useMemo(() => isoGrid(cols, rows), [cols, rows]);

  return (
    <path
      d={gridPath}
      fill="none"
      stroke={strokeColor}
      strokeWidth={strokeWidth}
      strokeLinejoin="round"
    />
  );
};

export default React.memo(IsoGrid);
