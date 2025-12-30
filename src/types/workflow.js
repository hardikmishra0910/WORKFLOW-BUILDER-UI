// Node types
export const NODE_TYPES = {
  START: 'start',
  ACTION: 'action',
  BRANCH: 'branch',
  END: 'end'
};

// Connection types for branch nodes
export const BRANCH_TYPES = {
  TRUE: 'true',
  FALSE: 'false'
};

// Create a new node
export const createNode = (type, label, id = null) => {
  const nodeId = id || `node_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  
  const baseNode = {
    id: nodeId,
    type,
    label,
    position: { x: 0, y: 0 }
  };

  switch (type) {
    case NODE_TYPES.START:
      return {
        ...baseNode,
        children: []
      };
    case NODE_TYPES.ACTION:
      return {
        ...baseNode,
        children: []
      };
    case NODE_TYPES.BRANCH:
      return {
        ...baseNode,
        branches: {
          [BRANCH_TYPES.TRUE]: [],
          [BRANCH_TYPES.FALSE]: []
        }
      };
    case NODE_TYPES.END:
      return {
        ...baseNode
      };
    default:
      throw new Error(`Unknown node type: ${type}`);
  }
};

// Create initial workflow with start node
export const createInitialWorkflow = () => {
  return createNode(NODE_TYPES.START, 'Start', 'start_node');
};