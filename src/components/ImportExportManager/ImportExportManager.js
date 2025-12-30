import React, { useState, useRef } from 'react';
import { useWorkflow } from '../../context/WorkflowContext';
import { exportWorkflow, importWorkflow, generateWorkflowSummary } from '../../utils/exportImport';
import './ImportExportManager.css';

const ImportExportManager = ({ onClose, onNotify }) => {
  const { workflow, loadWorkflow } = useWorkflow();
  const [activeTab, setActiveTab] = useState('export');
  const [exportOptions, setExportOptions] = useState({
    filename: 'my-workflow',
    includeMetadata: true,
    format: 'json'
  });
  const [importPreview, setImportPreview] = useState(null);
  const fileInputRef = useRef(null);

  const workflowSummary = generateWorkflowSummary(workflow);

  const handleExport = () => {
    try {
      const result = exportWorkflow(workflow, exportOptions.filename);
      if (onNotify) {
        onNotify(result.message, result.success ? 'success' : 'error');
      }
      if (result.success) {
        onClose();
      }
    } catch (error) {
      console.error('Export error:', error);
      if (onNotify) {
        onNotify('Failed to export workflow. Please try again.', 'error');
      }
    }
  };

  const handleFileSelect = async (event) => {
    const file = event.target.files[0];
    if (!file) return;

    try {
      const result = await importWorkflow(file);
      const summary = generateWorkflowSummary(result.data);
      
      setImportPreview({
        filename: file.name,
        data: result.data,
        metadata: result.metadata,
        summary: summary
      });
    } catch (error) {
      console.error('Import error:', error);
      if (onNotify) {
        onNotify(error.message, 'error');
      }
    }
    
    // Reset file input
    event.target.value = '';
  };

  const handleImport = () => {
    if (!importPreview) return;

    if (window.confirm('This will replace your current workflow. Continue?')) {
      loadWorkflow(importPreview.data);
      if (onNotify) {
        onNotify('Workflow imported successfully!', 'success');
      }
      onClose();
    }
  };

  const clearPreview = () => {
    setImportPreview(null);
  };

  return (
    <div className="import-export-overlay">
      <div className="import-export-manager">
        <div className="import-export-header">
          <h2>Import / Export Workflow</h2>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>

        <div className="import-export-tabs">
          <button
            className={`tab-btn ${activeTab === 'export' ? 'active' : ''}`}
            onClick={() => setActiveTab('export')}
          >
            📤 Export
          </button>
          <button
            className={`tab-btn ${activeTab === 'import' ? 'active' : ''}`}
            onClick={() => setActiveTab('import')}
          >
            📥 Import
          </button>
        </div>

        <div className="import-export-content">
          {activeTab === 'export' && (
            <div className="export-panel">
              <div className="current-workflow-info">
                <h3>Current Workflow</h3>
                <div className="workflow-stats">
                  <div className="stat-item">
                    <span className="stat-label">Total Nodes:</span>
                    <span className="stat-value">{workflowSummary.totalNodes}</span>
                  </div>
                  <div className="stat-item">
                    <span className="stat-label">Actions:</span>
                    <span className="stat-value">{workflowSummary.nodeTypes.action}</span>
                  </div>
                  <div className="stat-item">
                    <span className="stat-label">Branches:</span>
                    <span className="stat-value">{workflowSummary.nodeTypes.branch}</span>
                  </div>
                  <div className="stat-item">
                    <span className="stat-label">End Points:</span>
                    <span className="stat-value">{workflowSummary.nodeTypes.end}</span>
                  </div>
                  <div className="stat-item">
                    <span className="stat-label">Max Depth:</span>
                    <span className="stat-value">{workflowSummary.maxDepth}</span>
                  </div>
                </div>
              </div>

              <div className="export-options">
                <h3>Export Options</h3>
                <div className="option-group">
                  <label>Filename:</label>
                  <input
                    type="text"
                    value={exportOptions.filename}
                    onChange={(e) => setExportOptions({...exportOptions, filename: e.target.value})}
                    placeholder="Enter filename"
                  />
                </div>
                <div className="option-group">
                  <label>
                    <input
                      type="checkbox"
                      checked={exportOptions.includeMetadata}
                      onChange={(e) => setExportOptions({...exportOptions, includeMetadata: e.target.checked})}
                    />
                    Include metadata (creation date, version, etc.)
                  </label>
                </div>
              </div>

              <div className="export-actions">
                <button className="action-btn primary" onClick={handleExport}>
                  📤 Export Workflow
                </button>
              </div>
            </div>
          )}

          {activeTab === 'import' && (
            <div className="import-panel">
              <div className="import-section">
                <h3>Select Workflow File</h3>
                <div className="file-input-area">
                  <button 
                    className="file-select-btn"
                    onClick={() => fileInputRef.current?.click()}
                  >
                    📁 Choose JSON File
                  </button>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept=".json,application/json"
                    onChange={handleFileSelect}
                    style={{ display: 'none' }}
                  />
                  <p className="file-help">Select a JSON file exported from Workflow Builder</p>
                </div>
              </div>

              {importPreview && (
                <div className="import-preview">
                  <div className="preview-header">
                    <h3>Import Preview</h3>
                    <button className="clear-btn" onClick={clearPreview}>Clear</button>
                  </div>
                  
                  <div className="preview-info">
                    <div className="preview-item">
                      <span className="preview-label">File:</span>
                      <span className="preview-value">{importPreview.filename}</span>
                    </div>
                    {importPreview.metadata && (
                      <>
                        <div className="preview-item">
                          <span className="preview-label">Name:</span>
                          <span className="preview-value">{importPreview.metadata.name}</span>
                        </div>
                        <div className="preview-item">
                          <span className="preview-label">Export Date:</span>
                          <span className="preview-value">
                            {new Date(importPreview.metadata.exportDate || '').toLocaleDateString()}
                          </span>
                        </div>
                      </>
                    )}
                  </div>

                  <div className="preview-stats">
                    <h4>Workflow Statistics</h4>
                    <div className="workflow-stats">
                      <div className="stat-item">
                        <span className="stat-label">Total Nodes:</span>
                        <span className="stat-value">{importPreview.summary.totalNodes}</span>
                      </div>
                      <div className="stat-item">
                        <span className="stat-label">Actions:</span>
                        <span className="stat-value">{importPreview.summary.nodeTypes.action}</span>
                      </div>
                      <div className="stat-item">
                        <span className="stat-label">Branches:</span>
                        <span className="stat-value">{importPreview.summary.nodeTypes.branch}</span>
                      </div>
                      <div className="stat-item">
                        <span className="stat-label">End Points:</span>
                        <span className="stat-value">{importPreview.summary.nodeTypes.end}</span>
                      </div>
                    </div>
                  </div>

                  <div className="import-actions">
                    <button className="action-btn primary" onClick={handleImport}>
                      📥 Import This Workflow
                    </button>
                    <button className="action-btn secondary" onClick={clearPreview}>
                      Cancel
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ImportExportManager;