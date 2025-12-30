import React from 'react';
import { NODE_TYPES } from '../../types/workflow';
import './Minimap.css';

const Minimap = ({ workflow, onNodeClick }) => {
  const renderMinimapNode = (node, scale = 0.1) => {
    const getNodeColor = (type) => {
      switch (type) {
        case NODE_TYPES.START: return '#28a745';
        case NODE_TYPES.ACTION: return '#007bff';
        case NODE_TYPES.BRANCH: return '#ffc107';
        case NODE_TYPES.END: return '#dc3545';
        default: return '#6c757d';
      }
    };

    const renderConnections = (fromNode, children) => {
      if (!children || children.length === 0) return null;

      return children.map((child, index) => (
        <line
          key={`${fromNode.id}-${child.id}-${index}`}
          x1={(fromNode.position.x + 100) * scale}
          y1={(fromNode.position.y + 40) * scale}
          x2={(child.position.x + 100) * scale}
          y2={child.position.y * scale}
          stroke="#dee2e6"
          strokeWidth="1"
        />
      ));
    };

    const renderNodeTree = (node) => {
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
        Object.values(node.branches).flat().forEach(children => {
          const branchConnections = renderConnections(node, children);
          if (branchConnections) {
            connections.push(...branchConnections);
          }
        });
      }

      return (
        <g key={node.id}>
          {connections}
          <rect
            x={node.position.x * scale}
            y={node.position.y * scale}
            width={20}
            height={8}
            fill={getNodeColor(node.type)}
            rx="2"
            cursor="pointer"
            onClick={() => onNodeClick && onNodeClick(node)}
          />
          
          {/* Recursively render children */}
          {node.children && node.children.map(child => renderNodeTree(child))}
          
          {/* Recursively render branch children */}
          {node.branches && Object.values(node.branches).flat().map(child => renderNodeTree(child))}
        </g>
      );
    };

    return renderNodeTree(node);
  };

  // Calculate minimap dimensions
  const calculateMinimapDimensions = (node) => {
    let maxX = node.position.x + 200;
    let maxY = node.position.y + 80;

    const traverse = (n) => {
      maxX = Math.max(maxX, n.position.x + 200);
      maxY = Math.max(maxY, n.position.y + 80);

      if (n.children) {
        n.children.forEach(traverse);
      }
      if (n.branches) {
        Object.values(n.branches).flat().forEach(traverse);
      }
    };

    traverse(workflow);
    return { 
      width: Math.max((maxX + 100) * 0.1, 80), 
      height: Math.max((maxY + 100) * 0.1, 60) 
    };
  };

  const { width, height } = calculateMinimapDimensions(workflow);

  return (
    <div className="minimap">
      <div className="minimap-header">
        <span className="minimap-title">Overview</span>
      </div>
      <div className="minimap-content">
        <svg 
          width={width} 
          height={height} 
          className="minimap-svg"
          viewBox={`0 0 ${width} ${height}`}
        >
          {renderMinimapNode(workflow)}
        </svg>
      </div>
    </div>
  );
};

export default Minimap;