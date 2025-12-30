# Workflow Builder UI - Enhanced Frontend

A comprehensive React-based interactive workflow builder with a rich, modern frontend interface that allows users to create, edit, and manage complex workflow structures with different node types and branching logic.

## 🎨 Enhanced Frontend Features

### Core UI Components
- **🎯 Welcome Screen**: Beautiful onboarding experience with animated introduction
- **📊 Interactive Sidebar**: Workflow statistics, quick templates, and helpful tips
- **🎛️ Properties Panel**: Detailed node editing with type-specific configurations
- **🗺️ Minimap**: Bird's-eye view of the entire workflow for easy navigation
- **📈 Status Bar**: Real-time workflow statistics and application status
- **🎨 Modern Toolbar**: Enhanced with export/import capabilities

### Visual Design
- **🌈 Gradient Backgrounds**: Beautiful color schemes throughout the interface
- **✨ Smooth Animations**: CSS transitions and keyframe animations
- **🎭 Interactive Elements**: Hover effects, focus states, and visual feedback
- **📱 Responsive Design**: Works perfectly on desktop, tablet, and mobile
- **🎨 Color-Coded Nodes**: Each node type has distinct visual styling

### User Experience Enhancements
- **🎬 Welcome Animation**: Engaging introduction sequence
- **🔍 Node Selection**: Click nodes to view detailed properties
- **⌨️ Keyboard Shortcuts**: Full keyboard navigation support
- **💡 Interactive Tips**: Contextual help and guidance
- **📊 Live Statistics**: Real-time workflow metrics
- **🎯 Quick Templates**: Pre-built node templates for common patterns

## Features

### Core Functionality
- **Visual Workflow Canvas**: Interactive canvas with drag-and-drop-like experience
- **Multiple Node Types**:
  - **Start Node**: Entry point of the workflow (cannot be deleted)
  - **Action Node**: Single step/task with one outgoing connection
  - **Branch Node**: Decision point with multiple outgoing connections (True/False)
  - **End Node**: Terminal node with no outgoing connections

### Interactions
- **Add Nodes**: Click the "+" button on any non-End node to add children
- **Edit Labels**: Double-click any node label to edit inline
- **Delete Nodes**: Click the "×" button (except on Start node)
- **Smart Reconnection**: When deleting nodes, children automatically reconnect to maintain flow

### Advanced Features
- **Undo/Redo**: Full history management with keyboard shortcuts (Ctrl+Z, Ctrl+Y)
- **Save Workflow**: Export workflow structure to console (JSON format)
- **Keyboard Shortcuts**: Standard undo/redo shortcuts
- **Responsive Design**: Works on different screen sizes

## Technology Stack

- **React 18** with functional components and hooks
- **Pure CSS** for styling (no external UI libraries)
- **Context API** for state management
- **SVG** for connection lines and visual elements

## Getting Started

### Prerequisites
- Node.js (version 14 or higher)
- npm or yarn

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```

4. Open [http://localhost:3000](http://localhost:3000) to view it in the browser

### Building for Production

```bash
npm run build
```

## Project Structure

```
src/
├── components/
│   ├── Node/                 # Node component and styles
│   ├── AddNodeMenu/          # Modal for adding new nodes
│   ├── WorkflowCanvas/       # Main canvas component
│   └── Toolbar/              # Top toolbar with actions
├── context/
│   └── WorkflowContext.js    # Global state management
├── types/
│   └── workflow.js           # Data models and node types
├── utils/
│   └── workflowUtils.js      # Utility functions for workflow operations
├── App.js                    # Main application component
└── index.js                  # Application entry point
```

## Data Structure

The workflow is represented as a tree structure where each node contains:

```javascript
{
  id: "unique_identifier",
  type: "start|action|branch|end",
  label: "Node Label",
  position: { x: 0, y: 0 },
  
  // For start/action nodes:
  children: [/* child nodes */],
  
  // For branch nodes:
  branches: {
    true: [/* true branch children */],
    false: [/* false branch children */]
  }
}
```

## Usage Guide

### Creating a Workflow

1. **Start with the root node**: Every workflow begins with a "Start" node
2. **Add nodes**: Click the "+" button to add new nodes
3. **Choose node type**: Select from Action, Branch, or End nodes
4. **Edit labels**: Double-click any node to edit its label
5. **Create branches**: Use Branch nodes to create conditional logic
6. **Complete the flow**: End nodes terminate workflow paths

### Node Types Explained

- **Action Node**: Represents a single task or operation. Has one output connection.
- **Branch Node**: Represents a decision point. Has two output connections (True/False).
- **End Node**: Represents the completion of a workflow path. Has no output connections.

### Keyboard Shortcuts

- `Ctrl+Z` (or `Cmd+Z` on Mac): Undo last action
- `Ctrl+Y` (or `Cmd+Shift+Z` on Mac): Redo last undone action

## Architecture Decisions

### State Management
- Used React Context API for global state management
- Implemented reducer pattern for predictable state updates
- History management for undo/redo functionality

### Component Design
- Modular component architecture with clear separation of concerns
- Reusable components with prop-based configuration
- CSS modules approach for styling isolation

### Data Flow
- Unidirectional data flow following React best practices
- Immutable state updates for better performance and debugging
- Event-driven architecture for user interactions

## Performance Considerations

- Efficient tree traversal algorithms
- Minimal re-renders through proper state management
- CSS transitions for smooth animations
- SVG for scalable connection lines

## Browser Compatibility

- Modern browsers (Chrome, Firefox, Safari, Edge)
- ES6+ features used throughout
- CSS Grid and Flexbox for layouts

## Future Enhancements

Potential improvements that could be added:

- **Drag and Drop**: Physical node repositioning
- **Zoom and Pan**: Canvas navigation for large workflows
- **Export/Import**: Save workflows to files
- **Validation**: Workflow validation and error checking
- **Templates**: Pre-built workflow templates
- **Collaboration**: Multi-user editing capabilities

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is created as a take-home assignment and is for demonstration purposes.