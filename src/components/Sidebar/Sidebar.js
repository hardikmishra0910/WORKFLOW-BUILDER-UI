import React, { useState } from 'react';
import { useWorkflow } from '../../context/WorkflowContext';
import { NODE_TYPES, createNode } from '../../types/workflow';
import './Sidebar.css';

const Sidebar = ({ onNotify }) => {
  const { workflow, addNode } = useWorkflow();
  const [isCollapsed, setIsCollapsed] = useState(false);

  const nodeTemplates = [
    {
      type: NODE_TYPES.ACTION,
      label: 'Send Email',
      icon: '📧',
      description: 'Send notification email'
    },
    {
      type: NODE_TYPES.ACTION,
      label: 'API Call',
      icon: '🌐',
      description: 'Make HTTP request'
    },
    {
      type: NODE_TYPES.ACTION,
      label: 'Database Query',
      icon: '🗄️',
      description: 'Query database'
    },
    {
      type: NODE_TYPES.BRANCH,
      label: 'User Check',
      icon: '👤',
      description: 'Validate user permissions'
    },
    {
      type: NODE_TYPES.BRANCH,
      label: 'Data Validation',
      icon: '✅',
      description: 'Validate input data'
    },
    {
      type: NODE_TYPES.END,
      label: 'Success',
      icon: '🎉',
      description: 'Successful completion'
    },
    {
      type: NODE_TYPES.END,
      label: 'Error',
      icon: '❌',
      description: 'Error termination'
    }
  ];

  const countNodes = (node, counts = { action: 0, branch: 0, end: 0 }) => {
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

  const handleTemplateClick = (template) => {
    console.log('Template clicked:', template);
    
    // Find a suitable parent node to add the template to
    const findAvailableParent = (node) => {
      // Start node can always have children
      if (node.type === NODE_TYPES.START && (!node.children || node.children.length === 0)) {
        return { parentId: node.id, branchType: null };
      }
      
      // Action nodes can have one child
      if (node.type === NODE_TYPES.ACTION && (!node.children || node.children.length === 0)) {
        return { parentId: node.id, branchType: null };
      }
      
      // Branch nodes can have children in true/false branches
      if (node.type === NODE_TYPES.BRANCH) {
        if (!node.branches.true || node.branches.true.length === 0) {
          return { parentId: node.id, branchType: 'true' };
        }
        if (!node.branches.false || node.branches.false.length === 0) {
          return { parentId: node.id, branchType: 'false' };
        }
      }
      
      // Recursively check children
      if (node.children) {
        for (const child of node.children) {
          const result = findAvailableParent(child);
          if (result) return result;
        }
      }
      
      // Check branch children
      if (node.branches) {
        for (const branchChildren of Object.values(node.branches)) {
          for (const child of branchChildren) {
            const result = findAvailableParent(child);
            if (result) return result;
          }
        }
      }
      
      return null;
    };

    const parentInfo = findAvailableParent(workflow);
    console.log('Parent info found:', parentInfo);
    
    if (parentInfo) {
      const newNode = createNode(template.type, template.label);
      console.log('Creating node:', newNode);
      addNode(parentInfo.parentId, newNode, parentInfo.branchType);
      if (onNotify) {
        onNotify(`Added "${template.label}" to your workflow!`, 'success');
      }
    } else {
      if (onNotify) {
        onNotify('No available parent node found. Try adding nodes manually.', 'warning');
      }
    }
  };

  return (
    <div className={`sidebar ${isCollapsed ? 'collapsed' : ''}`}>
      <div className="sidebar-header">
        <h3>Workflow Tools</h3>
        <button 
          className="collapse-btn"
          onClick={() => setIsCollapsed(!isCollapsed)}
        >
          {isCollapsed ? '→' : '←'}
        </button>
      </div>

      {!isCollapsed && (
        <>
          <div className="sidebar-section">
            <h4>📊 Workflow Stats</h4>
            <div className="stats-grid">
              <div className="stat-item">
                <span className="stat-icon">⚡</span>
                <span className="stat-value">{stats.action}</span>
                <span className="stat-label">Actions</span>
              </div>
              <div className="stat-item">
                <span className="stat-icon">🔀</span>
                <span className="stat-value">{stats.branch}</span>
                <span className="stat-label">Branches</span>
              </div>
              <div className="stat-item">
                <span className="stat-icon">🏁</span>
                <span className="stat-value">{stats.end}</span>
                <span className="stat-label">Endpoints</span>
              </div>
            </div>
          </div>

          <div className="sidebar-section">
            <h4>🎯 Quick Templates</h4>
            <div className="template-list">
              {nodeTemplates.map((template, index) => (
                <div 
                  key={index} 
                  className="template-item"
                  data-type={template.type}
                  onClick={() => handleTemplateClick(template)}
                  draggable
                  onDragStart={(e) => {
                    e.dataTransfer.setData('text/plain', JSON.stringify(template));
                    e.currentTarget.classList.add('dragging');
                  }}
                  onDragEnd={(e) => {
                    e.currentTarget.classList.remove('dragging');
                  }}
                  title={`Click to add ${template.label} or drag to canvas`}
                >
                  <div className="template-icon">{template.icon}</div>
                  <div className="template-content">
                    <div className="template-name">{template.label}</div>
                    <div className="template-desc">{template.description}</div>
                  </div>
                  <div className="template-add-btn">+</div>
                </div>
              ))}
            </div>
          </div>

          <div className="sidebar-section">
            <h4>💡 Tips</h4>
            <div className="tips-list">
              <div className="tip-item">
                <span className="tip-icon">💡</span>
                <span>Double-click nodes to edit labels</span>
              </div>
              <div className="tip-item">
                <span className="tip-icon">⌨️</span>
                <span>Use Ctrl+Z/Y for undo/redo</span>
              </div>
              <div className="tip-item">
                <span className="tip-icon">🔗</span>
                <span>Deleted nodes auto-reconnect</span>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default Sidebar;