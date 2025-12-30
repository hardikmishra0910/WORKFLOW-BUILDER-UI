import React, { useRef } from 'react';
import { useWorkflow } from '../../context/WorkflowContext';
import { createDemoWorkflow } from '../../data/demoWorkflow';
import { calculateNodePositions } from '../../utils/workflowUtils';
import { exportWorkflow, importWorkflow } from '../../utils/exportImport';
import './Toolbar.css';

const Toolbar = ({ onOpenTemplates, onOpenImportExport, onNotify }) => {
  const { saveWorkflow, loadWorkflow, undo, redo, historyIndex, history, workflow } = useWorkflow();
  const fileInputRef = useRef(null);

  const canUndo = historyIndex > 0;
  const canRedo = historyIndex < history.length - 1;

  const loadDemo = () => {
    if (window.confirm('This will replace the current workflow. Continue?')) {
      const demoWorkflow = createDemoWorkflow();
      const positionedWorkflow = calculateNodePositions(demoWorkflow);
      
      // We need to dispatch this through the context
      // For now, we'll just log it and ask user to refresh
      console.log('Demo workflow:', positionedWorkflow);
      if (onNotify) {
        onNotify('Demo workflow logged to console. Refresh the page and check the console to see the structure.', 'info');
      }
    }
  };

  const handleExport = () => {
    try {
      const result = exportWorkflow(workflow, 'my-workflow');
      if (onNotify) {
        onNotify(result.message, result.success ? 'success' : 'error');
      }
    } catch (error) {
      console.error('Export error:', error);
      if (onNotify) {
        onNotify('Failed to export workflow. Please try again.', 'error');
      }
    }
  };

  const handleImportClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileSelect = async (event) => {
    const file = event.target.files[0];
    if (!file) return;

    try {
      const result = await importWorkflow(file);
      
      if (window.confirm('This will replace your current workflow. Continue?')) {
        loadWorkflow(result.data);
        if (onNotify) {
          onNotify(result.message, 'success');
        }
      }
    } catch (error) {
      console.error('Import error:', error);
      if (onNotify) {
        onNotify(error.message, 'error');
      }
    }
    
    // Reset file input
    event.target.value = '';
  };

  return (
    <div className="toolbar">
      <div className="toolbar-section">
        <h1 className="toolbar-title">Workflow Builder</h1>
      </div>
      
      <div className="toolbar-section">
        <button
          className={`toolbar-btn ${!canUndo ? 'disabled' : ''}`}
          onClick={undo}
          disabled={!canUndo}
          title="Undo (Ctrl+Z)"
        >
          ↶ Undo
        </button>
        
        <button
          className={`toolbar-btn ${!canRedo ? 'disabled' : ''}`}
          onClick={redo}
          disabled={!canRedo}
          title="Redo (Ctrl+Y)"
        >
          ↷ Redo
        </button>
        
        <div className="toolbar-divider"></div>
        
        <button
          className="toolbar-btn primary"
          onClick={saveWorkflow}
          title="Save workflow to console"
        >
          💾 Save
        </button>
        
        <button
          className="toolbar-btn"
          onClick={loadDemo}
          title="Load demo workflow"
        >
          🎯 Demo
        </button>

        <button
          className="toolbar-btn"
          onClick={onOpenTemplates}
          title="Browse workflow templates"
        >
          📋 Templates
        </button>

        <div className="toolbar-divider"></div>

        <button
          className="toolbar-btn"
          onClick={handleExport}
          title="Quick export workflow as JSON file"
        >
          📤 Export
        </button>

        <button
          className="toolbar-btn"
          onClick={handleImportClick}
          title="Quick import workflow from JSON file"
        >
          📥 Import
        </button>
        
        <button
          className="toolbar-btn"
          onClick={onOpenImportExport}
          title="Advanced import/export options"
        >
          🔄 Import/Export
        </button>
        
        <input
          ref={fileInputRef}
          type="file"
          accept=".json,application/json"
          onChange={handleFileSelect}
          style={{ display: 'none' }}
        />
      </div>
    </div>
  );
};

export default Toolbar;