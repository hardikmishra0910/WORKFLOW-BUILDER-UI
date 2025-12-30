# Drag & Drop + Sibling Node Features - Implementation Guide

## 🚀 New Features Overview

The Workflow Builder now includes advanced node manipulation features:

1. **🎯 View Examples Button** - Enhanced welcome screen with direct access to templates
2. **🖱️ Drag & Drop Nodes** - Move nodes anywhere in the workspace by dragging
3. **↔️ Sibling Node Addition** - Add nodes to the left or right of existing nodes

## ✨ Features Implemented

### 1. **View Examples Button (Welcome Screen)**
- **Location**: Welcome screen front page
- **Functionality**: Direct access to Template Manager from welcome screen
- **User Flow**: Welcome → View Examples → Template Manager → Browse/Apply templates
- **Integration**: Seamlessly opens Template Manager without entering main app

### 2. **Drag & Drop Node Positioning**
- **Mouse Interaction**: Click and drag any node to reposition it
- **Visual Feedback**: Node scales up and shows shadow while dragging
- **Smooth Movement**: Real-time position updates during drag
- **Constraint Handling**: Prevents dragging outside canvas bounds
- **Cursor Changes**: Grab cursor on hover, grabbing cursor while dragging

### 3. **Sibling Node Addition**
- **Left/Right Placement**: Add nodes as siblings to existing nodes
- **Smart Positioning**: Automatically positions siblings with proper spacing
- **Visual Controls**: Left (←) and Right (→) arrow buttons on node hover
- **Hierarchy Preservation**: Maintains proper parent-child relationships
- **Automatic Layout**: Integrates with existing layout calculation system

## 🎮 How to Use New Features

### **View Examples (Welcome Screen)**
1. **Access**: Open app → Welcome screen appears
2. **Click**: "View Examples" button
3. **Browse**: Template Manager opens with all available templates
4. **Apply**: Choose and apply templates directly
5. **Start**: Begin with pre-built workflow structures

### **Drag & Drop Nodes**
1. **Select**: Hover over any node (cursor changes to grab hand)
2. **Drag**: Click and hold, then drag to desired position
3. **Visual**: Node scales up and shows shadow while dragging
4. **Release**: Drop node at new position
5. **Update**: Connections automatically adjust to new positions

### **Add Sibling Nodes**
1. **Hover**: Move mouse over any non-root node
2. **Buttons Appear**: Left (←) and Right (→) arrow buttons show
3. **Click**: Choose left or right arrow to add sibling
4. **Placement**: New "New Sibling" action node appears
5. **Edit**: Double-click to rename the new sibling node

## 🔧 Technical Implementation

### **Drag & Drop System**
```javascript
// Mouse event handling
handleMouseDown(e) {
  // Prevent dragging buttons/inputs
  // Calculate initial positions
  // Set up mouse move/up listeners
  // Update node position in real-time
}

// Position update
updateNodePosition(nodeId, newPosition) {
  // Updates node position in workflow state
  // Triggers re-render with new coordinates
  // Maintains connection line updates
}
```

### **Sibling Addition Logic**
```javascript
// Sibling placement algorithm
addSiblingNode(targetNodeId, newNode, direction) {
  // Find parent of target node
  // Calculate sibling position (±250px offset)
  // Insert into parent's children array
  // Maintain proper hierarchy
}

// Position calculation
siblingPosition = {
  x: targetNode.x + (direction === 'right' ? 250 : -250),
  y: targetNode.y // Same vertical level
}
```

### **State Management Integration**
```javascript
// New workflow actions
WORKFLOW_ACTIONS = {
  UPDATE_NODE_POSITION: 'UPDATE_NODE_POSITION',
  ADD_SIBLING_NODE: 'ADD_SIBLING_NODE',
  // ... existing actions
}

// Context API integration
const { updateNodePosition, addSiblingNode } = useWorkflow();
```

## 🎨 Visual Design Features

### **Drag & Drop Feedback**
- **Hover State**: Grab cursor indicates draggable nodes
- **Drag State**: Node scales to 105% with enhanced shadow
- **Opacity**: Slight transparency (90%) during drag
- **Z-Index**: Dragged node appears above all others
- **Smooth Transitions**: CSS transitions for all state changes

### **Sibling Controls**
- **Visibility**: Buttons appear only on hover
- **Positioning**: Positioned outside node boundaries (left: -40px, right: -40px)
- **Styling**: Circular teal buttons with arrow symbols
- **Hover Effects**: Scale up to 110% on hover
- **Shadow**: Subtle drop shadow for depth

### **Welcome Screen Enhancement**
- **Button Styling**: Consistent with existing design
- **Hover Effects**: Smooth color transitions
- **Accessibility**: Proper focus indicators and ARIA labels
- **Responsive**: Works on all screen sizes

## 🚀 User Experience Benefits

### **Improved Workflow Creation**
1. **Flexible Layout**: Move nodes to optimal positions
2. **Visual Organization**: Arrange workflows for better readability
3. **Quick Expansion**: Add siblings without complex navigation
4. **Template Access**: Immediate access to examples and templates

### **Enhanced Productivity**
1. **Drag Positioning**: No need for manual coordinate entry
2. **Sibling Addition**: Quick horizontal expansion of workflows
3. **Visual Feedback**: Clear indication of all interactive elements
4. **Template Integration**: Start with proven workflow patterns

### **Better User Flow**
1. **Welcome → Examples**: Direct path to learning and templates
2. **Drag → Position**: Intuitive node positioning
3. **Hover → Add**: Discoverable sibling addition
4. **Visual → Functional**: Clear visual cues for all actions

## 🔮 Advanced Use Cases

### **Complex Workflow Layout**
1. **Drag nodes** to create custom layouts
2. **Add siblings** for parallel processing paths
3. **Organize visually** for better comprehension
4. **Template starting points** for consistent structures

### **Workflow Optimization**
1. **Rearrange nodes** for logical flow
2. **Add parallel paths** using siblings
3. **Visual debugging** through better organization
4. **Template-based** rapid prototyping

### **Collaborative Design**
1. **Standard layouts** through template usage
2. **Visual clarity** through drag positioning
3. **Consistent patterns** via sibling placement
4. **Shared templates** for team workflows

## 🎯 Integration with Existing Features

### **Template System**
- **View Examples** provides direct template access
- **Drag positioning** works with imported templates
- **Sibling addition** enhances template customization

### **Export/Import**
- **Position data** preserved in exports
- **Sibling relationships** maintained in imports
- **Layout integrity** across save/load cycles

### **Undo/Redo**
- **Drag operations** fully support undo/redo
- **Sibling additions** tracked in history
- **Position changes** reversible

## 🔧 Performance Considerations

### **Drag Optimization**
- **Throttled updates** during drag operations
- **Efficient re-rendering** of connections
- **Minimal DOM manipulation** during movement

### **Memory Management**
- **Event listener cleanup** on component unmount
- **State updates** batched for performance
- **Connection recalculation** optimized

## 🛡️ Error Handling

### **Drag Constraints**
- **Boundary checking** prevents out-of-bounds positioning
- **Invalid drag targets** (buttons, inputs) ignored
- **Graceful fallback** if drag operation fails

### **Sibling Addition Safety**
- **Root node protection** (no siblings for start node)
- **Parent validation** before sibling insertion
- **Position calculation** with bounds checking

The new drag & drop and sibling features significantly enhance the workflow creation experience, providing intuitive visual manipulation and rapid workflow expansion capabilities while maintaining the robust architecture and user experience standards of the existing system.