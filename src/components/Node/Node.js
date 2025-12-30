import React, { useState, useRef } from 'react';
import { NODE_TYPES, BRANCH_TYPES } from '../../types/workflow';
import { useWorkflow } from '../../context/WorkflowContext';
import './Node.css';

const Node = ({ node, isRoot = false, isSelected = false, onSelect, onShowAddMenu, onShowSiblingMenu }) => {
  const { deleteNode, updateNodeLabel, updateNodePosition } = useWorkflow();
  const [isEditing, setIsEditing] = useState(false);
  const [editLabel, setEditLabel] = useState(node.label);
  const [isDragging, setIsDragging] = useState(false);
  const nodeRef = useRef(null);

  const handleLabelEdit = () => {
    if (editLabel.trim() && editLabel !== node.label) {
      updateNodeLabel(node.id, editLabel.trim());
    }
    setIsEditing(false);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleLabelEdit();
    } else if (e.key === 'Escape') {
      setEditLabel(node.label);
      setIsEditing(false);
    }
  };

  const handleDelete = () => {
    if (!isRoot && window.confirm('Are you sure you want to delete this node?')) {
      deleteNode(node.id);
    }
  };

  const handleNodeClick = (e) => {
    e.stopPropagation();
    if (onSelect && !isDragging) {
      onSelect(node);
    }
  };

  const handleMouseDown = (e) => {
    if (isEditing) return;
    
    // Prevent dragging when clicking on buttons
    if (e.target.tagName === 'BUTTON' || e.target.tagName === 'INPUT') {
      return;
    }
    
    e.preventDefault();
    e.stopPropagation();
    
    const startX = e.clientX;
    const startY = e.clientY;
    const startNodeX = node.position.x;
    const startNodeY = node.position.y;
    
    setIsDragging(true);
    
    const handleMouseMove = (e) => {
      const deltaX = e.clientX - startX;
      const deltaY = e.clientY - startY;
      
      const newX = Math.max(0, startNodeX + deltaX);
      const newY = Math.max(0, startNodeY + deltaY);
      
      updateNodePosition(node.id, { x: newX, y: newY });
    };
    
    const handleMouseUp = () => {
      setIsDragging(false);
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
    
    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);
  };

  const getNodeIcon = () => {
    switch (node.type) {
      case NODE_TYPES.START:
        return '▶️';
      case NODE_TYPES.ACTION:
        return '⚡';
      case NODE_TYPES.BRANCH:
        return '🔀';
      case NODE_TYPES.END:
        return '🏁';
      default:
        return '📦';
    }
  };

  const handleAddSibling = (direction) => {
    if (onShowSiblingMenu) {
      onShowSiblingMenu(node.id, direction);
    }
  };

  const canAddChildren = node.type !== NODE_TYPES.END;
  const canAddSiblings = !isRoot; // Can't add siblings to root node

  return (
    <div className="node-container">
      <div 
        ref={nodeRef}
        className={`node node-${node.type} ${isSelected ? 'selected' : ''} ${isDragging ? 'dragging' : ''}`}
        onClick={handleNodeClick}
        onMouseDown={handleMouseDown}
        style={{ cursor: isDragging ? 'grabbing' : 'grab' }}
      >
        <div className="node-header">
          <span className="node-icon">{getNodeIcon()}</span>
          {isEditing ? (
            <input
              type="text"
              value={editLabel}
              onChange={(e) => setEditLabel(e.target.value)}
              onBlur={handleLabelEdit}
              onKeyDown={handleKeyPress}
              className="node-label-input"
              autoFocus
            />
          ) : (
            <span 
              className="node-label"
              onDoubleClick={() => setIsEditing(true)}
              title="Double-click to edit"
            >
              {node.label}
            </span>
          )}
          {!isRoot && (
            <button 
              className="node-delete-btn"
              onClick={handleDelete}
              title="Delete node"
            >
              ×
            </button>
          )}
        </div>

        {canAddChildren && (
          <div className="node-connections">
            {node.type === NODE_TYPES.BRANCH ? (
              <div className="branch-connections">
                <button
                  className="add-connection-btn true-branch"
                  onClick={() => onShowAddMenu && onShowAddMenu(node.id, BRANCH_TYPES.TRUE)}
                  title="Add node to True branch"
                >
                  + True
                </button>
                <button
                  className="add-connection-btn false-branch"
                  onClick={() => onShowAddMenu && onShowAddMenu(node.id, BRANCH_TYPES.FALSE)}
                  title="Add node to False branch"
                >
                  + False
                </button>
              </div>
            ) : (
              <button
                className="add-connection-btn"
                onClick={() => onShowAddMenu && onShowAddMenu(node.id, null)}
                title="Add next node"
              >
                +
              </button>
            )}
          </div>
        )}

        {canAddSiblings && (
          <div className="sibling-controls">
            <button
              className="sibling-btn left"
              onClick={() => handleAddSibling('left')}
              title="Add sibling to the left"
            >
              ←
            </button>
            <button
              className="sibling-btn right"
              onClick={() => handleAddSibling('right')}
              title="Add sibling to the right"
            >
              →
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Node;