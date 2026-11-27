import React, { useMemo } from 'react';
import { layoutLinkedListScene, ListNodeDef } from '../../engine/layout';
import { buildScene } from '../../engine/scene';
import SceneCanvas from '../../engine/SceneCanvas';

interface LinkedListDiagramProps {
  nodes: ListNodeDef[];
  highlighted?: number[];
  isDoubly?: boolean;
  pointers?: Array<{ nodeIdx: number; label: string }>;
  className?: string;
}

const LinkedListDiagram: React.FC<LinkedListDiagramProps> = ({
  nodes,
  highlighted = [],
  isDoubly = false,
  pointers = [],
  className,
}) => {
  const scene = useMemo(() => {
    const sceneDef = layoutLinkedListScene({
      nodes,
      highlighted,
      isDoubly,
      pointers,
    });
    return buildScene(sceneDef);
  }, [nodes, highlighted, isDoubly, pointers]);

  return <SceneCanvas scene={scene} className={className} />;
};

export default React.memo(LinkedListDiagram);
