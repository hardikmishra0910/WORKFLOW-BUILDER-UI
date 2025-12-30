import React, { createContext, useContext, useReducer } from 'react';
import { createInitialWorkflow } from '../types/workflow';
import { addNodeToParent, deleteNode, updateNodeLabel, calculateNodePositions, updateNodePosition, addSiblingNode } from '../utils/workflowUtils';

const WorkflowContext = createContext();

// Action types
const WORKFLOW_ACTIONS = {
  ADD_NODE: 'ADD_NODE',
  ADD_SIBLING_NODE: 'ADD_SIBLING_NODE',
  DELETE_NODE: 'DELETE_NODE',
  UPDATE_NODE_LABEL: 'UPDATE_NODE_LABEL',
  UPDATE_NODE_POSITION: 'UPDATE_NODE_POSITION',
  SAVE_WORKFLOW: 'SAVE_WORKFLOW',
  LOAD_WORKFLOW: 'LOAD_WORKFLOW',
  UNDO: 'UNDO',
  REDO: 'REDO'
};

// Initial state
const initialState = {
  workflow: calculateNodePositions(createInitialWorkflow(), 0, 0, 0, false),
  history: [],
  historyIndex: -1,
  maxHistorySize: 50
};

// Reducer
const workflowReducer = (state, action) => {
  switch (action.type) {
    case WORKFLOW_ACTIONS.ADD_NODE: {
      const { parentId, newNode, branchType } = action.payload;
      const newWorkflow = addNodeToParent(state.workflow, parentId, newNode, branchType);
      // Only calculate positions for new nodes, preserve existing manual positions
      const positionedWorkflow = calculateNodePositions(newWorkflow, 0, 0, 0, true);
      
      return {
        ...state,
        workflow: positionedWorkflow,
        history: [...state.history.slice(0, state.historyIndex + 1), state.workflow].slice(-state.maxHistorySize),
        historyIndex: Math.min(state.historyIndex + 1, state.maxHistorySize - 1)
      };
    }

    case WORKFLOW_ACTIONS.ADD_SIBLING_NODE: {
      const { targetNodeId, newNode, direction } = action.payload;
      const newWorkflow = addSiblingNode(state.workflow, targetNodeId, newNode, direction);
      // Preserve existing positions when adding siblings
      const positionedWorkflow = calculateNodePositions(newWorkflow, 0, 0, 0, true);
      
      return {
        ...state,
        workflow: positionedWorkflow,
        history: [...state.history.slice(0, state.historyIndex + 1), state.workflow].slice(-state.maxHistorySize),
        historyIndex: Math.min(state.historyIndex + 1, state.maxHistorySize - 1)
      };
    }

    case WORKFLOW_ACTIONS.DELETE_NODE: {
      const { nodeId } = action.payload;
      const newWorkflow = deleteNode(state.workflow, nodeId);
      // Preserve existing positions when deleting nodes
      const positionedWorkflow = calculateNodePositions(newWorkflow, 0, 0, 0, true);
      
      return {
        ...state,
        workflow: positionedWorkflow,
        history: [...state.history.slice(0, state.historyIndex + 1), state.workflow].slice(-state.maxHistorySize),
        historyIndex: Math.min(state.historyIndex + 1, state.maxHistorySize - 1)
      };
    }

    case WORKFLOW_ACTIONS.UPDATE_NODE_LABEL: {
      const { nodeId, newLabel } = action.payload;
      const newWorkflow = updateNodeLabel(state.workflow, nodeId, newLabel);
      
      return {
        ...state,
        workflow: newWorkflow
      };
    }

    case WORKFLOW_ACTIONS.SAVE_WORKFLOW: {
      console.log('Workflow Data Structure:', JSON.stringify(state.workflow, null, 2));
      return state;
    }

    case WORKFLOW_ACTIONS.UPDATE_NODE_POSITION: {
      const { nodeId, position } = action.payload;
      const newWorkflow = updateNodePosition(state.workflow, nodeId, position);
      
      return {
        ...state,
        workflow: newWorkflow
      };
    }

    case WORKFLOW_ACTIONS.LOAD_WORKFLOW: {
      const { workflowData } = action.payload;
      // For loaded workflows, recalculate all positions (don't preserve)
      const positionedWorkflow = calculateNodePositions(workflowData, 0, 0, 0, false);
      
      return {
        ...state,
        workflow: positionedWorkflow,
        history: [...state.history.slice(0, state.historyIndex + 1), state.workflow].slice(-state.maxHistorySize),
        historyIndex: Math.min(state.historyIndex + 1, state.maxHistorySize - 1)
      };
    }

    case WORKFLOW_ACTIONS.UNDO: {
      if (state.historyIndex > 0) {
        return {
          ...state,
          workflow: state.history[state.historyIndex - 1],
          historyIndex: state.historyIndex - 1
        };
      }
      return state;
    }

    case WORKFLOW_ACTIONS.REDO: {
      if (state.historyIndex < state.history.length - 1) {
        return {
          ...state,
          workflow: state.history[state.historyIndex + 1],
          historyIndex: state.historyIndex + 1
        };
      }
      return state;
    }

    default:
      return state;
  }
};

// Provider component
export const WorkflowProvider = ({ children }) => {
  const [state, dispatch] = useReducer(workflowReducer, initialState);

  const actions = {
    addNode: (parentId, newNode, branchType = null) => {
      dispatch({
        type: WORKFLOW_ACTIONS.ADD_NODE,
        payload: { parentId, newNode, branchType }
      });
    },
    
    addSiblingNode: (targetNodeId, newNode, direction = 'right') => {
      dispatch({
        type: WORKFLOW_ACTIONS.ADD_SIBLING_NODE,
        payload: { targetNodeId, newNode, direction }
      });
    },
    
    deleteNode: (nodeId) => {
      dispatch({
        type: WORKFLOW_ACTIONS.DELETE_NODE,
        payload: { nodeId }
      });
    },
    
    updateNodeLabel: (nodeId, newLabel) => {
      dispatch({
        type: WORKFLOW_ACTIONS.UPDATE_NODE_LABEL,
        payload: { nodeId, newLabel }
      });
    },
    
    updateNodePosition: (nodeId, position) => {
      dispatch({
        type: WORKFLOW_ACTIONS.UPDATE_NODE_POSITION,
        payload: { nodeId, position }
      });
    },
    
    saveWorkflow: () => {
      dispatch({ type: WORKFLOW_ACTIONS.SAVE_WORKFLOW });
    },
    
    loadWorkflow: (workflowData) => {
      dispatch({
        type: WORKFLOW_ACTIONS.LOAD_WORKFLOW,
        payload: { workflowData }
      });
    },
    
    undo: () => {
      dispatch({ type: WORKFLOW_ACTIONS.UNDO });
    },
    
    redo: () => {
      dispatch({ type: WORKFLOW_ACTIONS.REDO });
    }
  };

  return (
    <WorkflowContext.Provider value={{ ...state, ...actions }}>
      {children}
    </WorkflowContext.Provider>
  );
};

// Hook to use workflow context
export const useWorkflow = () => {
  const context = useContext(WorkflowContext);
  if (!context) {
    throw new Error('useWorkflow must be used within a WorkflowProvider');
  }
  return context;
};