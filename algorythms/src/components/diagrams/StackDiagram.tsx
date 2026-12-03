import React, { useMemo } from 'react';
import { layoutStackScene } from '../../engine/layout';
import { buildScene } from '../../engine/scene';
import SceneCanvas from '../../engine/SceneCanvas';

interface StackDiagramProps {
  items: string[];
  topIdx?: number;
  className?: string;
}

const StackDiagram: React.FC<StackDiagramProps> = ({
  items,
  topIdx,
  className,
}) => {
  const scene = useMemo(() => {
    const sceneDef = layoutStackScene({
      items,
      topIdx,
    });
    return buildScene(sceneDef);
  }, [items, topIdx]);

  return <SceneCanvas scene={scene} className={className} />;
};

export default React.memo(StackDiagram);
