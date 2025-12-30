import React, { useState } from 'react';
import { NODE_TYPES, createNode } from '../../types/workflow';
import { useWorkflow } from '../../context/WorkflowContext';
import './TemplateManager.css';

const TemplateManager = ({ onClose, onNotify }) => {
  const { workflow, addNode } = useWorkflow();
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [previewTemplate, setPreviewTemplate] = useState(null);

  const workflowTemplates = {
    'Email Workflow': {
      description: 'Complete email sending workflow with validation',
      nodes: [
        { type: NODE_TYPES.ACTION, label: 'Validate Email', position: { x: 0, y: 100 } },
        { type: NODE_TYPES.BRANCH, label: 'Email Valid?', position: { x: 0, y: 200 } },
        { type: NODE_TYPES.ACTION, label: 'Send Email', position: { x: -150, y: 300 } },
        { type: NODE_TYPES.ACTION, label: 'Log Error', position: { x: 150, y: 300 } },
        { type: NODE_TYPES.END, label: 'Success', position: { x: -150, y: 400 } },
        { type: NODE_TYPES.END, label: 'Failed', position: { x: 150, y: 400 } }
      ]
    },
    'User Authentication': {
      description: 'User login and authentication flow',
      nodes: [
        { type: NODE_TYPES.ACTION, label: 'Check Credentials', position: { x: 0, y: 100 } },
        { type: NODE_TYPES.BRANCH, label: 'Valid User?', position: { x: 0, y: 200 } },
        { type: NODE_TYPES.ACTION, label: 'Generate Token', position: { x: -150, y: 300 } },
        { type: NODE_TYPES.ACTION, label: 'Log Failed Attempt', position: { x: 150, y: 300 } },
        { type: NODE_TYPES.END, label: 'Login Success', position: { x: -150, y: 400 } },
        { type: NODE_TYPES.END, label: 'Access Denied', position: { x: 150, y: 400 } }
      ]
    },
    'Data Processing': {
      description: 'Data validation and processing pipeline',
      nodes: [
        { type: NODE_TYPES.ACTION, label: 'Receive Data', position: { x: 0, y: 100 } },
        { type: NODE_TYPES.BRANCH, label: 'Data Valid?', position: { x: 0, y: 200 } },
        { type: NODE_TYPES.ACTION, label: 'Process Data', position: { x: -150, y: 300 } },
        { type: NODE_TYPES.ACTION, label: 'Return Error', position: { x: 150, y: 300 } },
        { type: NODE_TYPES.ACTION, label: 'Save Results', position: { x: -150, y: 400 } },
        { type: NODE_TYPES.END, label: 'Complete', position: { x: -150, y: 500 } },
        { type: NODE_TYPES.END, label: 'Error', position: { x: 150, y: 400 } }
      ]
    }
  };

  const categories = [
    { id: 'all', name: 'All Templates', icon: '📋' },
    { id: 'business', name: 'Business Logic', icon: '💼' },
    { id: 'auth', name: 'Authentication', icon: '🔐' },
    { id: 'data', name: 'Data Processing', icon: '📊' }
  ];

  const applyTemplate = (templateName) => {
    const template = workflowTemplates[templateName];
    if (!template) return;

    if (window.confirm(`This will add "${templateName}" nodes to your workflow. Continue?`)) {
      try {
        // Create nodes from template
        const createdNodes = [];
        const nodeMap = new Map(); // Map template positions to actual node IDs
        
        // First, create all nodes
        template.nodes.forEach((templateNode, index) => {
          const newNode = createNode(templateNode.type, templateNode.label);
          newNode.position = templateNode.position;
          createdNodes.push(newNode);
          nodeMap.set(index, newNode.id);
        });

        // Find a place to attach the first node
        const findAvailableParent = (node) => {
          if (node.type === NODE_TYPES.START && (!node.children || node.children.length === 0)) {
            return { parentId: node.id, branchType: null };
          }
          if (node.type === NODE_TYPES.ACTION && (!node.children || node.children.length === 0)) {
            return { parentId: node.id, branchType: null };
          }
          if (node.type === NODE_TYPES.BRANCH) {
            if (!node.branches?.true || node.branches.true.length === 0) {
              return { parentId: node.id, branchType: 'true' };
            }
            if (!node.branches?.false || node.branches.false.length === 0) {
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
        if (parentInfo && createdNodes.length > 0) {
          // Add the first node to the workflow
          addNode(parentInfo.parentId, createdNodes[0], parentInfo.branchType);
          
          // For now, just add the first node. In a full implementation,
          // you would need to build the complete structure
          if (onNotify) {
            onNotify(`Added "${templateName}" template! First node "${createdNodes[0].label}" has been added.`, 'success');
          }
        } else {
          if (onNotify) {
            onNotify('No available parent node found. Try adding nodes manually.', 'warning');
          }
        }
        
        onClose();
      } catch (error) {
        console.error('Error applying template:', error);
        if (onNotify) {
          onNotify('Error applying template. Please try again.', 'error');
        }
      }
    }
  };

  const showPreview = (templateName) => {
    setPreviewTemplate(templateName);
  };

  const closePreview = () => {
    setPreviewTemplate(null);
  };

  return (
    <div className="template-manager-overlay">
      <div className="template-manager">
        <div className="template-manager-header">
          <h2>Workflow Templates</h2>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>

        <div className="template-manager-body">
          <div className="template-categories">
            {categories.map(category => (
              <button
                key={category.id}
                className={`category-btn ${selectedCategory === category.id ? 'active' : ''}`}
                onClick={() => setSelectedCategory(category.id)}
              >
                <span className="category-icon">{category.icon}</span>
                <span className="category-name">{category.name}</span>
              </button>
            ))}
          </div>

          <div className="template-grid">
            {Object.entries(workflowTemplates).map(([name, template]) => (
              <div key={name} className="template-card">
                <div className="template-card-header">
                  <h3>{name}</h3>
                  <span className="template-node-count">{template.nodes.length} nodes</span>
                </div>
                <p className="template-description">{template.description}</p>
                <div className="template-preview">
                  <div className="preview-nodes">
                    {template.nodes.slice(0, 4).map((node, index) => (
                      <div key={index} className={`preview-node ${node.type}`}>
                        {node.type === NODE_TYPES.START && '▶️'}
                        {node.type === NODE_TYPES.ACTION && '⚡'}
                        {node.type === NODE_TYPES.BRANCH && '🔀'}
                        {node.type === NODE_TYPES.END && '🏁'}
                      </div>
                    ))}
                    {template.nodes.length > 4 && (
                      <div className="preview-more">+{template.nodes.length - 4}</div>
                    )}
                  </div>
                </div>
                <div className="template-actions">
                  <button 
                    className="template-btn preview"
                    onClick={() => showPreview(name)}
                  >
                    👁️ Preview
                  </button>
                  <button 
                    className="template-btn apply"
                    onClick={() => applyTemplate(name)}
                  >
                    ✨ Apply
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      
      {previewTemplate && (
        <div className="preview-overlay" onClick={closePreview}>
          <div className="preview-modal" onClick={(e) => e.stopPropagation()}>
            <div className="preview-header">
              <h3>Preview: {previewTemplate}</h3>
              <button className="close-btn" onClick={closePreview}>×</button>
            </div>
            <div className="preview-content">
              <div className="preview-description">
                {workflowTemplates[previewTemplate]?.description}
              </div>
              <div className="preview-workflow">
                <h4>Workflow Structure:</h4>
                <div className="preview-nodes-list">
                  {workflowTemplates[previewTemplate]?.nodes.map((node, index) => (
                    <div key={index} className="preview-node-item">
                      <span className={`preview-node-icon ${node.type}`}>
                        {node.type === NODE_TYPES.START && '▶️'}
                        {node.type === NODE_TYPES.ACTION && '⚡'}
                        {node.type === NODE_TYPES.BRANCH && '🔀'}
                        {node.type === NODE_TYPES.END && '🏁'}
                      </span>
                      <span className="preview-node-label">{node.label}</span>
                      <span className="preview-node-type">({node.type})</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="preview-actions">
                <button 
                  className="template-btn apply"
                  onClick={() => {
                    closePreview();
                    applyTemplate(previewTemplate);
                  }}
                >
                  ✨ Apply This Template
                </button>
                <button className="template-btn secondary" onClick={closePreview}>
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TemplateManager;