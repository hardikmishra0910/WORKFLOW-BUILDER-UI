import { NODE_TYPES } from '../types/workflow';

// Find a node by ID in the workflow tree
export const findNodeById = (workflow, targetId) => {
  if (workflow.id === targetId) {
    return workflow;
  }

  // Search in children (for START and ACTION nodes)
  if (workflow.children) {
    for (const child of workflow.children) {
      const found = findNodeById(child, targetId);
      if (found) return found;
    }
  }

  // Search in branches (for BRANCH nodes)
  if (workflow.branches) {
    for (const branchKey of Object.keys(workflow.branches)) {
      for (const child of workflow.branches[branchKey]) {
        const found = findNodeById(child, targetId);
        if (found) return found;
      }
    }
  }

  return null;
};

// Find parent of a node
export const findParentNode = (workflow, targetId, parent = null) => {
  if (workflow.id === targetId) {
    return parent;
  }

  // Search in children
  if (workflow.children) {
    for (const child of workflow.children) {
      if (child.id === targetId) {
        return workflow;
      }
      const found = findParentNode(child, targetId, workflow);
      if (found) return found;
    }
  }

  // Search in branches
  if (workflow.branches) {
    for (const branchKey of Object.keys(workflow.branches)) {
      for (const child of workflow.branches[branchKey]) {
        if (child.id === targetId) {
          return { node: workflow, branch: branchKey };
        }
        const found = findParentNode(child, targetId, workflow);
        if (found) return found;
      }
    }
  }

  return null;
};

// Add a node as child
export const addNodeToParent = (workflow, parentId, newNode, branchType = null) => {
  const clonedWorkflow = JSON.parse(JSON.stringify(workflow));
  const parent = findNodeById(clonedWorkflow, parentId);
  
  if (!parent) return workflow;

  if (parent.type === NODE_TYPES.BRANCH && branchType) {
    if (!parent.branches[branchType]) {
      parent.branches[branchType] = [];
    }
    parent.branches[branchType].push(newNode);
  } else if (parent.children) {
    parent.children.push(newNode);
  }

  return clonedWorkflow;
};

// Delete a node and reconnect its children to parent
export const deleteNode = (workflow, nodeId) => {
  if (nodeId === 'start_node') {
    return workflow; // Cannot delete start node
  }

  const clonedWorkflow = JSON.parse(JSON.stringify(workflow));
  const parentInfo = findParentNode(clonedWorkflow, nodeId);
  const nodeToDelete = findNodeById(clonedWorkflow, nodeId);
  
  if (!parentInfo || !nodeToDelete) return workflow;

  // Handle different parent types
  if (parentInfo.branch) {
    // Parent is a branch node
    const parent = parentInfo.node;
    const branchKey = parentInfo.branch;
    const nodeIndex = parent.branches[branchKey].findIndex(n => n.id === nodeId);
    
    if (nodeIndex !== -1) {
      // Remove the node
      parent.branches[branchKey].splice(nodeIndex, 1);
      
      // Add deleted node's children to the same branch
      if (nodeToDelete.children) {
        parent.branches[branchKey].push(...nodeToDelete.children);
      } else if (nodeToDelete.branches) {
        // If deleting a branch node, add all its branch children
        Object.values(nodeToDelete.branches).forEach(branchChildren => {
          parent.branches[branchKey].push(...branchChildren);
        });
      }
    }
  } else {
    // Parent is a regular node with children array
    const nodeIndex = parentInfo.children.findIndex(n => n.id === nodeId);
    
    if (nodeIndex !== -1) {
      // Remove the node
      parentInfo.children.splice(nodeIndex, 1);
      
      // Add deleted node's children to parent
      if (nodeToDelete.children) {
        parentInfo.children.push(...nodeToDelete.children);
      } else if (nodeToDelete.branches) {
        // If deleting a branch node, add all its branch children
        Object.values(nodeToDelete.branches).forEach(branchChildren => {
          parentInfo.children.push(...branchChildren);
        });
      }
    }
  }

  return clonedWorkflow;
};

// Update node label
export const updateNodeLabel = (workflow, nodeId, newLabel) => {
  const clonedWorkflow = JSON.parse(JSON.stringify(workflow));
  const node = findNodeById(clonedWorkflow, nodeId);
  
  if (node) {
    node.label = newLabel;
  }
  
  return clonedWorkflow;
};

// Calculate positions for layout
export const calculateNodePositions = (workflow, x = 0, y = 0, level = 0, preserveManualPositions = true) => {
  const NODE_WIDTH = 200;
  const HORIZONTAL_SPACING = 250;
  const VERTICAL_SPACING = 120;

  // Only set position if it doesn't exist or if we're not preserving manual positions
  if (!workflow.position || !preserveManualPositions) {
    workflow.position = { x, y };
  }

  let currentY = (workflow.position?.y || y) + VERTICAL_SPACING;
  let childrenWidth = 0;

  // Handle children (for START and ACTION nodes)
  if (workflow.children && workflow.children.length > 0) {
    workflow.children.forEach((child, index) => {
      // If child has a manual position and we're preserving them, use it
      if (preserveManualPositions && child.position) {
        calculateNodePositions(child, child.position.x, child.position.y, level + 1, preserveManualPositions);
        childrenWidth = Math.max(childrenWidth, child.position.x + NODE_WIDTH);
      } else {
        const childX = (workflow.position?.x || x) + (index * HORIZONTAL_SPACING);
        calculateNodePositions(child, childX, currentY, level + 1, preserveManualPositions);
        childrenWidth = Math.max(childrenWidth, childX + NODE_WIDTH);
      }
    });
  }

  // Handle branches (for BRANCH nodes)
  if (workflow.branches) {
    let branchIndex = 0;
    Object.keys(workflow.branches).forEach(branchKey => {
      const branchChildren = workflow.branches[branchKey];
      branchChildren.forEach((child, childIndex) => {
        // If child has a manual position and we're preserving them, use it
        if (preserveManualPositions && child.position) {
          calculateNodePositions(child, child.position.x, child.position.y, level + 1, preserveManualPositions);
          childrenWidth = Math.max(childrenWidth, child.position.x + NODE_WIDTH);
        } else {
          const childX = (workflow.position?.x || x) + (branchIndex * HORIZONTAL_SPACING) + (childIndex * HORIZONTAL_SPACING);
          calculateNodePositions(child, childX, currentY, level + 1, preserveManualPositions);
          childrenWidth = Math.max(childrenWidth, childX + NODE_WIDTH);
        }
      });
      branchIndex++;
    });
  }

  return workflow;
};
// Update node position
export const updateNodePosition = (workflow, nodeId, newPosition) => {
  const clonedWorkflow = JSON.parse(JSON.stringify(workflow));
  const node = findNodeById(clonedWorkflow, nodeId);
  
  if (node) {
    node.position = newPosition;
  }
  
  return clonedWorkflow;
};
// Add sibling node (left or right)
export const addSiblingNode = (workflow, targetNodeId, newNode, direction = 'right') => {
  const clonedWorkflow = JSON.parse(JSON.stringify(workflow));
  const parentInfo = findParentNode(clonedWorkflow, targetNodeId);
  const targetNode = findNodeById(clonedWorkflow, targetNodeId);
  
  if (!parentInfo || !targetNode) return workflow;

  // Calculate sibling position
  const siblingOffset = direction === 'right' ? 250 : -250;
  newNode.position = {
    x: targetNode.position.x + siblingOffset,
    y: targetNode.position.y
  };

  // Handle different parent types
  if (parentInfo.branch) {
    // Parent is a branch node
    const parent = parentInfo.node;
    const branchKey = parentInfo.branch;
    const nodeIndex = parent.branches[branchKey].findIndex(n => n.id === targetNodeId);
    
    if (nodeIndex !== -1) {
      const insertIndex = direction === 'right' ? nodeIndex + 1 : nodeIndex;
      parent.branches[branchKey].splice(insertIndex, 0, newNode);
    }
  } else {
    // Parent is a regular node with children array
    const nodeIndex = parentInfo.children.findIndex(n => n.id === targetNodeId);
    
    if (nodeIndex !== -1) {
      const insertIndex = direction === 'right' ? nodeIndex + 1 : nodeIndex;
      parentInfo.children.splice(insertIndex, 0, newNode);
    }
  }

  return clonedWorkflow;
};