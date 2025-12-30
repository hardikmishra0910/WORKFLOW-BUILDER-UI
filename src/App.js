import React, { useEffect, useState } from 'react';
import { WorkflowProvider, useWorkflow } from './context/WorkflowContext';
import Toolbar from './components/Toolbar/Toolbar';
import Sidebar from './components/Sidebar/Sidebar';
import WorkflowCanvas from './components/WorkflowCanvas/WorkflowCanvas';
import PropertiesPanel from './components/PropertiesPanel/PropertiesPanel';
import Minimap from './components/Minimap/Minimap';
import WelcomeScreen from './components/WelcomeScreen/WelcomeScreen';
import StatusBar from './components/StatusBar/StatusBar';
import TemplateManager from './components/TemplateManager/TemplateManager';
import AddNodeMenu from './components/AddNodeMenu/AddNodeMenu';
import SiblingNodeMenu from './components/SiblingNodeMenu/SiblingNodeMenu';
import ImportExportManager from './components/ImportExportManager/ImportExportManager';
import Notification from './components/Notification/Notification';
import { findNodeById } from './utils/workflowUtils';
import { useNotification } from './hooks/useNotification';
import './App.css';

const AppContent = () => {
  const { workflow, undo, redo } = useWorkflow();
  const { notifications, addNotification, removeNotification } = useNotification();
  const [selectedNodeId, setSelectedNodeId] = useState(null);
  const [showPropertiesPanel, setShowPropertiesPanel] = useState(false);
  const [showWelcome, setShowWelcome] = useState(true);
  const [showTemplateManager, setShowTemplateManager] = useState(false);
  const [showImportExportManager, setShowImportExportManager] = useState(false);
  const [showAddNodeMenu, setShowAddNodeMenu] = useState(false);
  const [addNodeContext, setAddNodeContext] = useState({ parentId: null, branchType: null });
  const [showSiblingMenu, setShowSiblingMenu] = useState(false);
  const [siblingContext, setSiblingContext] = useState({ targetNodeId: null, direction: null });

  const selectedNode = selectedNodeId ? findNodeById(workflow, selectedNodeId) : null;

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.ctrlKey || e.metaKey) {
        if (e.key === 'z' && !e.shiftKey) {
          e.preventDefault();
          undo();
        } else if ((e.key === 'y') || (e.key === 'z' && e.shiftKey)) {
          e.preventDefault();
          redo();
        }
      }
      
      // ESC to deselect
      if (e.key === 'Escape') {
        setSelectedNodeId(null);
        setShowPropertiesPanel(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [undo, redo]);

  const handleNodeSelect = (node) => {
    setSelectedNodeId(node.id);
    setShowPropertiesPanel(true);
  };

  const handleGetStarted = () => {
    setShowWelcome(false);
  };

  const handleOpenTemplates = () => {
    setShowTemplateManager(true);
  };

  const handleCloseTemplates = () => {
    setShowTemplateManager(false);
  };

  const handleOpenImportExport = () => {
    setShowImportExportManager(true);
  };

  const handleCloseImportExport = () => {
    setShowImportExportManager(false);
  };

  const handleShowSiblingMenu = (targetNodeId, direction) => {
    setSiblingContext({ targetNodeId, direction });
    setShowSiblingMenu(true);
  };

  const handleCloseSiblingMenu = () => {
    setShowSiblingMenu(false);
    setSiblingContext({ targetNodeId: null, direction: null });
  };

  const handleShowAddMenu = (parentId, branchType) => {
    setAddNodeContext({ parentId, branchType });
    setShowAddNodeMenu(true);
  };

  const handleCloseAddMenu = () => {
    setShowAddNodeMenu(false);
    setAddNodeContext({ parentId: null, branchType: null });
  };

  if (showWelcome) {
    return <WelcomeScreen onGetStarted={handleGetStarted} onViewExamples={handleOpenTemplates} />;
  }

  return (
    <div className="app">
      <Toolbar 
        onOpenTemplates={handleOpenTemplates} 
        onOpenImportExport={handleOpenImportExport}
        onNotify={addNotification} 
      />
      <div className="app-body">
        <Sidebar onNotify={addNotification} />
        <main className="app-main">
          <WorkflowCanvas 
            workflow={workflow} 
            selectedNodeId={selectedNodeId}
            onNodeSelect={handleNodeSelect}
            onShowAddMenu={handleShowAddMenu}
            onShowSiblingMenu={handleShowSiblingMenu}
          />
          <Minimap 
            workflow={workflow} 
            onNodeClick={handleNodeSelect}
          />
        </main>
        {showPropertiesPanel && (
          <PropertiesPanel 
            selectedNode={selectedNode}
            onClose={() => setShowPropertiesPanel(false)}
          />
        )}
      </div>
      <StatusBar />
      {showTemplateManager && (
        <TemplateManager onClose={handleCloseTemplates} onNotify={addNotification} />
      )}
      {showImportExportManager && (
        <ImportExportManager onClose={handleCloseImportExport} onNotify={addNotification} />
      )}
      {showAddNodeMenu && (
        <AddNodeMenu
          parentId={addNodeContext.parentId}
          branchType={addNodeContext.branchType}
          onClose={handleCloseAddMenu}
        />
      )}
      {showSiblingMenu && (
        <SiblingNodeMenu
          targetNodeId={siblingContext.targetNodeId}
          direction={siblingContext.direction}
          onClose={handleCloseSiblingMenu}
        />
      )}
      
      {notifications.map((notification, index) => (
        <div key={notification.id} style={{ top: `${80 + (index * 70)}px` }}>
          <Notification
            message={notification.message}
            type={notification.type}
            duration={notification.duration}
            onClose={() => removeNotification(notification.id)}
          />
        </div>
      ))}
    </div>
  );
};

const App = () => {
  return (
    <WorkflowProvider>
      <AppContent />
    </WorkflowProvider>
  );
};

export default App;