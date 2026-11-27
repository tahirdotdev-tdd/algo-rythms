import React, { useMemo } from 'react';
import { layoutQueueScene } from '../../engine/layout';
import { buildScene } from '../../engine/scene';
import SceneCanvas from '../../engine/SceneCanvas';

interface QueueDiagramProps {
  items: string[];
  frontIdx?: number;
  backIdx?: number;
  className?: string;
}

const QueueDiagram: React.FC<QueueDiagramProps> = ({
  items,
  frontIdx = 0,
  backIdx,
  className,
}) => {
  const scene = useMemo(() => {
    const sceneDef = layoutQueueScene({
      items,
      frontIdx,
      backIdx,
    });
    return buildScene(sceneDef);
  }, [items, frontIdx, backIdx]);

  return <SceneCanvas scene={scene} className={className} />;
};

export default React.memo(QueueDiagram);
