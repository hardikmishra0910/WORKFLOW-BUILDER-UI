import React from 'react';
import { useWorkflow } from '../../context/WorkflowContext';
import { NODE_TYPES } from '../../types/workflow';
import './StatusBar.css';

const StatusBar = () => {
  const { workflow, historyIndex, history } = useWorkflow();

  const countNodes = (node, counts = { total: 0, action: 0, branch: 0, end: 0 }) => {
    counts.total++;
    if (node.type === NODE_TYPES.ACTION) counts.action++;
    if (node.type === NODE_TYPES.BRANCH) counts.branch++;
    if (node.type === NODE_TYPES.END) counts.end++;

    if (node.children) {
      node.children.forEach(child => countNodes(child, counts));
    }
    if (node.branches) {
      Object.values(node.branches).flat().forEach(child => countNodes(child, counts));
    }
    return counts;
  };

  const stats = countNodes(workflow);
  const hasUnsavedChanges = historyIndex >= 0;

  return (
    <div className="status-bar">
      <div className="status-section">
        <span className="status-item">
          <span className="status-icon">📊</span>
          <span className="status-text">
            {stats.total} nodes ({stats.action} actions, {stats.branch} branches, {stats.end} ends)
          </span>
        </span>
      </div>

      <div className="status-section">
        <span className="status-item">
          <span className="status-icon">📝</span>
          <span className="status-text">
            {hasUnsavedChanges ? 'Modified' : 'Saved'}
          </span>
        </span>

        <span className="status-item">
          <span className="status-icon">🔄</span>
          <span className="status-text">
            History: {historyIndex + 1}/{history.length + 1}
          </span>
        </span>

        <span className="status-item">
          <span className="status-icon">🚀</span>
          <span className="status-text">Ready</span>
        </span>
      </div>
    </div>
  );
};

export default StatusBar;