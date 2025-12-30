import React from 'react';
import Node from '../Node/Node';
import { BRANCH_TYPES } from '../../types/workflow';
import './WorkflowCanvas.css';

const WorkflowCanvas = ({ workflow, selectedNodeId, onNodeSelect, onShowAddMenu, onShowSiblingMenu }) => {
  const renderConnections = (node, children, branchType = null) => {
    if (!children || children.length === 0) return null;

    return children.map((child, index) => {
      const startX = node.position.x + 100; // Center of parent node
      const startY = node.position.y + 80;  // Bottom of parent node
      const endX = child.position.x + 100;  // Center of child node
      const endY = child.position.y;        // Top of child node

      const pathId = `connection-${node.id}-${child.id}-${index}`;
      
      // Create a curved path
      const midY = startY + (endY - startY) / 2;
      const path = `M ${startX} ${startY} Q ${startX} ${midY} ${endX} ${endY}`;

      return (
        <g key={pathId}>
          <path
            d={path}
            stroke={branchType === BRANCH_TYPES.TRUE ? '#28a745' : 
                   branchType === BRANCH_TYPES.FALSE ? '#dc3545' : '#6c757d'}
            strokeWidth="2"
            fill="none"
            markerEnd="url(#arrowhead)"
            className="connection-line"
          />
          {branchType && (
            <text
              x={startX + (endX - startX) * 0.3}
              y={startY + (endY - startY) * 0.3}
              className="branch-label"
              fill={branchType === BRANCH_TYPES.TRUE ? '#28a745' : '#dc3545'}
            >
              {branchType}
            </text>
          )}
        </g>
      );
    });
  };

  const renderNodeTree = (node, isRoot = false) => {
    const connections = [];
    
    // Render connections for children
    if (node.children) {
      const childConnections = renderConnections(node, node.children);
      if (childConnections) {
        connections.push(...childConnections);
      }
    }
    
    // Render connections for branches
    if (node.branches) {
      Object.keys(node.branches).forEach(branchKey => {
        const branchConnections = renderConnections(node, node.branches[branchKey], branchKey);
        if (branchConnections) {
          connections.push(...branchConnections);
        }
      });
    }

    return (
      <React.Fragment key={node.id}>
        {connections}
        <foreignObject
          x={node.position.x}
          y={node.position.y}
          width="200"
          height="120"
        >
          <Node 
            node={node} 
            isRoot={isRoot} 
            isSelected={selectedNodeId === node.id}
            onSelect={onNodeSelect}
            onShowAddMenu={onShowAddMenu}
            onShowSiblingMenu={onShowSiblingMenu}
          />
        </foreignObject>
        
        {/* Recursively render children */}
        {node.children && node.children.map(child => renderNodeTree(child))}
        
        {/* Recursively render branch children */}
        {node.branches && Object.values(node.branches).flat().map(child => renderNodeTree(child))}
      </React.Fragment>
    );
  };

  // Calculate canvas dimensions
  const calculateCanvasDimensions = (node) => {
    let maxX = node.position.x + 200;
    let maxY = node.position.y + 120;

    const traverse = (n) => {
      maxX = Math.max(maxX, n.position.x + 200);
      maxY = Math.max(maxY, n.position.y + 120);

      if (n.children) {
        n.children.forEach(traverse);
      }
      if (n.branches) {
        Object.values(n.branches).flat().forEach(traverse);
      }
    };

    traverse(workflow);
    return { width: Math.max(maxX + 100, 800), height: Math.max(maxY + 100, 600) };
  };

  const { width, height } = calculateCanvasDimensions(workflow);

  return (
    <div className="workflow-canvas">
      <svg width={width} height={height} className="workflow-svg">
        <defs>
          <marker
            id="arrowhead"
            markerWidth="10"
            markerHeight="7"
            refX="9"
            refY="3.5"
            orient="auto"
          >
            <polygon
              points="0 0, 10 3.5, 0 7"
              fill="#6c757d"
            />
          </marker>
        </defs>
        {renderNodeTree(workflow, true)}
      </svg>
    </div>
  );
};

export default WorkflowCanvas;