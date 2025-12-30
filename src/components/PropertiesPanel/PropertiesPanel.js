import React, { useState } from 'react';
import { useWorkflow } from '../../context/WorkflowContext';
import { NODE_TYPES } from '../../types/workflow';
import './PropertiesPanel.css';

const PropertiesPanel = ({ selectedNode, onClose }) => {
  const { updateNodeLabel } = useWorkflow();
  const [label, setLabel] = useState(selectedNode?.label || '');
  const [description, setDescription] = useState('');

  if (!selectedNode) {
    return (
      <div className="properties-panel">
        <div className="properties-header">
          <h3>Properties</h3>
        </div>
        <div className="properties-content">
          <div className="no-selection">
            <span className="no-selection-icon">📋</span>
            <p>Select a node to view its properties</p>
          </div>
        </div>
      </div>
    );
  }

  const handleSave = () => {
    if (label.trim() && label !== selectedNode.label) {
      updateNodeLabel(selectedNode.id, label.trim());
    }
  };

  const getNodeTypeInfo = (type) => {
    switch (type) {
      case NODE_TYPES.START:
        return { color: '#28a745', icon: '▶️', name: 'Start Node' };
      case NODE_TYPES.ACTION:
        return { color: '#007bff', icon: '⚡', name: 'Action Node' };
      case NODE_TYPES.BRANCH:
        return { color: '#ffc107', icon: '🔀', name: 'Branch Node' };
      case NODE_TYPES.END:
        return { color: '#dc3545', icon: '🏁', name: 'End Node' };
      default:
        return { color: '#6c757d', icon: '📦', name: 'Unknown' };
    }
  };

  const nodeInfo = getNodeTypeInfo(selectedNode.type);

  return (
    <div className="properties-panel">
      <div className="properties-header">
        <h3>Properties</h3>
        {onClose && (
          <button className="close-btn" onClick={onClose}>×</button>
        )}
      </div>

      <div className="properties-content">
        <div className="node-info">
          <div className="node-type-badge" style={{ backgroundColor: nodeInfo.color }}>
            <span className="node-type-icon">{nodeInfo.icon}</span>
            <span className="node-type-name">{nodeInfo.name}</span>
          </div>
          <div className="node-id">ID: {selectedNode.id}</div>
        </div>

        <div className="property-group">
          <label className="property-label">Label</label>
          <input
            type="text"
            className="property-input"
            value={label}
            onChange={(e) => setLabel(e.target.value)}
            onBlur={handleSave}
            placeholder="Enter node label"
          />
        </div>

        <div className="property-group">
          <label className="property-label">Description</label>
          <textarea
            className="property-textarea"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Enter node description (optional)"
            rows="3"
          />
        </div>

        {selectedNode.type === NODE_TYPES.BRANCH && (
          <div className="property-group">
            <label className="property-label">Branch Configuration</label>
            <div className="branch-info">
              <div className="branch-path">
                <span className="branch-label true">True Path</span>
                <span className="branch-count">
                  {selectedNode.branches?.true?.length || 0} nodes
                </span>
              </div>
              <div className="branch-path">
                <span className="branch-label false">False Path</span>
                <span className="branch-count">
                  {selectedNode.branches?.false?.length || 0} nodes
                </span>
              </div>
            </div>
          </div>
        )}

        {selectedNode.children && (
          <div className="property-group">
            <label className="property-label">Children</label>
            <div className="children-info">
              <span className="children-count">
                {selectedNode.children.length} child nodes
              </span>
            </div>
          </div>
        )}

        <div className="property-group">
          <label className="property-label">Position</label>
          <div className="position-info">
            <span>X: {Math.round(selectedNode.position?.x || 0)}</span>
            <span>Y: {Math.round(selectedNode.position?.y || 0)}</span>
          </div>
        </div>

        <div className="property-actions">
          <button className="property-btn primary" onClick={handleSave}>
            Save Changes
          </button>
          <button className="property-btn secondary">
            Reset
          </button>
        </div>
      </div>
    </div>
  );
};

export default PropertiesPanel;