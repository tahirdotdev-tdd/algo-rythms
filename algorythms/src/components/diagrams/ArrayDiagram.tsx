import React, { useMemo } from 'react';
import { layoutArrayScene } from '../../engine/layout';
import { buildScene } from '../../engine/scene';
import SceneCanvas from '../../engine/SceneCanvas';

interface Pointer {
  index: number;
  label: string;
}

interface ArrayArrow {
  fromIndex: number;
  toIndex: number;
  kind?: 'forward' | 'backward' | 'skip';
  label?: string;
}

interface ArrayDiagramProps {
  values: (string | number)[];
  highlighted?: number[];
  pointers?: Pointer[];
  arrows?: ArrayArrow[];
  className?: string;
}

const ArrayDiagram: React.FC<ArrayDiagramProps> = ({
  values,
  highlighted = [],
  pointers = [],
  arrows = [],
  className,
}) => {
  const scene = useMemo(() => {
    const sceneDef = layoutArrayScene({
      values,
      highlighted,
      pointers,
      arrows,
    });
    return buildScene(sceneDef);
  }, [values, highlighted, pointers, arrows]);

  return <SceneCanvas scene={scene} className={className} />;
};

export default React.memo(ArrayDiagram);
