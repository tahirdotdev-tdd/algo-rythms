import React, { useMemo } from 'react';
import { layoutTreeScene, TreeNodeItem } from '../../engine/layout';
import { buildScene } from '../../engine/scene';
import SceneCanvas from '../../engine/SceneCanvas';

interface TreeDiagramProps {
  nodes: TreeNodeItem[];
  highlighted?: number[];
  className?: string;
}

const TreeDiagram: React.FC<TreeDiagramProps> = ({
  nodes,
  highlighted = [],
  className,
}) => {
  const scene = useMemo(() => {
    const sceneDef = layoutTreeScene({
      nodes,
      highlighted,
    });
    return buildScene(sceneDef);
  }, [nodes, highlighted]);

  return <SceneCanvas scene={scene} className={className} />;
};

export default React.memo(TreeDiagram);
