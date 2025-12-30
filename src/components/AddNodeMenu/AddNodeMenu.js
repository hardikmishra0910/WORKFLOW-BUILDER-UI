import React, { useRef, useEffect } from 'react';
import { NODE_TYPES, createNode } from '../../types/workflow';
import { useWorkflow } from '../../context/WorkflowContext';
import './AddNodeMenu.css';

const AddNodeMenu = ({ parentId, branchType, onClose }) => {
  const { addNode } = useWorkflow();
  const menuRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        onClose();
      }
    };

    const handleEscapeKey = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    // Prevent body scroll
    document.body.classList.add('modal-open');

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscapeKey);
    
    // Focus the menu for better accessibility
    if (menuRef.current) {
      menuRef.current.focus();
    }
    
    return () => {
      document.body.classList.remove('modal-open');
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscapeKey);
    };
  }, [onClose]);

  const handleAddNode = (nodeType) => {
    let defaultLabel = '';
    switch (nodeType) {
      case NODE_TYPES.ACTION:
        defaultLabel = 'New Action';
        break;
      case NODE_TYPES.BRANCH:
        defaultLabel = 'New Condition';
        break;
      case NODE_TYPES.END:
        defaultLabel = 'End';
        break;
      default:
        defaultLabel = 'New Node';
    }

    const newNode = createNode(nodeType, defaultLabel);
    addNode(parentId, newNode, branchType);
    onClose();
  };

  const menuOptions = [
    {
      type: NODE_TYPES.ACTION,
      label: 'Action',
      description: 'Single step or task',
      icon: '⚡',
      color: '#007bff'
    },
    {
      type: NODE_TYPES.BRANCH,
      label: 'Branch',
      description: 'Decision point (if/else)',
      icon: '🔀',
      color: '#ffc107'
    },
    {
      type: NODE_TYPES.END,
      label: 'End',
      description: 'Final step',
      icon: '🏁',
      color: '#dc3545'
    }
  ];

  return (
    <div className="add-node-menu-overlay">
      <div 
        className="add-node-menu" 
        ref={menuRef}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-labelledby="add-node-title"
      >
        <div className="add-node-menu-header">
          <h3 id="add-node-title">Add Node</h3>
          <button 
            className="close-btn" 
            onClick={onClose}
            aria-label="Close menu"
          >
            ×
          </button>
        </div>
        <div className="add-node-menu-options">
          {menuOptions.map((option) => (
            <button
              key={option.type}
              className="add-node-option"
              onClick={() => handleAddNode(option.type)}
              style={{ borderLeftColor: option.color }}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handleAddNode(option.type);
                }
              }}
              aria-describedby={`option-desc-${option.type}`}
            >
              <span className="option-icon">{option.icon}</span>
              <div className="option-content">
                <div className="option-label">{option.label}</div>
                <div className="option-description" id={`option-desc-${option.type}`}>
                  {option.description}
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AddNodeMenu;