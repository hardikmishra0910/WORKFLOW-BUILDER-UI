import React from 'react';
import './WelcomeScreen.css';

const WelcomeScreen = ({ onGetStarted, onViewExamples }) => {
  return (
    <div className="welcome-screen">
      <div className="welcome-content">
        <div className="welcome-header">
          <div className="welcome-icon">🚀</div>
          <h1 className="welcome-title">Welcome to Workflow Builder</h1>
          <p className="welcome-subtitle">
            Create powerful, visual workflows with an intuitive drag-and-drop interface
          </p>
        </div>

        <div className="welcome-features">
          <div className="feature-card">
            <div className="feature-icon">⚡</div>
            <h3>Action Nodes</h3>
            <p>Create sequential tasks and operations</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🔀</div>
            <h3>Branch Logic</h3>
            <p>Add conditional decision points</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🏁</div>
            <h3>End Points</h3>
            <p>Define workflow completion states</p>
          </div>
        </div>

        <div className="welcome-actions">
          <button className="welcome-btn primary" onClick={onGetStarted}>
            Get Started
          </button>
          <button className="welcome-btn secondary" onClick={onViewExamples}>
            View Examples
          </button>
        </div>

        <div className="welcome-tips">
          <div className="tip">
            <span className="tip-icon">💡</span>
            <span>Double-click nodes to edit labels</span>
          </div>
          <div className="tip">
            <span className="tip-icon">⌨️</span>
            <span>Use Ctrl+Z/Y for undo/redo</span>
          </div>
          <div className="tip">
            <span className="tip-icon">🎯</span>
            <span>Click "+" to add new nodes</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WelcomeScreen;