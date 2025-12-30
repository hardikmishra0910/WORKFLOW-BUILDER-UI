// Export workflow to JSON file
export const exportWorkflow = (workflow, filename = 'workflow') => {
  try {
    // Create a clean export object with metadata
    const exportData = {
      version: '1.0.0',
      exportDate: new Date().toISOString(),
      metadata: {
        name: filename,
        description: 'Exported workflow from Workflow Builder',
        nodeCount: countNodes(workflow),
        createdBy: 'Workflow Builder UI'
      },
      workflow: workflow
    };

    // Convert to JSON string
    const jsonString = JSON.stringify(exportData, null, 2);
    
    // Create blob and download
    const blob = new Blob([jsonString], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    
    // Create download link
    const link = document.createElement('a');
    link.href = url;
    link.download = `${filename}_${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    // Clean up
    URL.revokeObjectURL(url);
    
    return { success: true, message: 'Workflow exported successfully!' };
  } catch (error) {
    console.error('Export error:', error);
    return { success: false, message: 'Failed to export workflow. Please try again.' };
  }
};

// Import workflow from JSON file
export const importWorkflow = (file) => {
  return new Promise((resolve, reject) => {
    if (!file) {
      reject(new Error('No file selected'));
      return;
    }

    if (file.type !== 'application/json' && !file.name.endsWith('.json')) {
      reject(new Error('Please select a valid JSON file'));
      return;
    }

    const reader = new FileReader();
    
    reader.onload = (event) => {
      try {
        const jsonData = JSON.parse(event.target.result);
        
        // Validate the imported data
        const validation = validateWorkflowData(jsonData);
        if (!validation.isValid) {
          reject(new Error(validation.error));
          return;
        }

        // Extract workflow data
        const workflowData = jsonData.workflow || jsonData;
        
        resolve({
          success: true,
          data: workflowData,
          metadata: jsonData.metadata || null,
          message: 'Workflow imported successfully!'
        });
      } catch (error) {
        console.error('Import error:', error);
        reject(new Error('Invalid JSON file. Please check the file format.'));
      }
    };

    reader.onerror = () => {
      reject(new Error('Failed to read file. Please try again.'));
    };

    reader.readAsText(file);
  });
};

// Validate workflow data structure
const validateWorkflowData = (data) => {
  try {
    // Check if it's a workflow export or raw workflow
    const workflow = data.workflow || data;
    
    // Basic structure validation
    if (!workflow || typeof workflow !== 'object') {
      return { isValid: false, error: 'Invalid workflow structure' };
    }

    // Check required fields
    if (!workflow.id || !workflow.type || !workflow.label) {
      return { isValid: false, error: 'Missing required workflow fields (id, type, label)' };
    }

    // Validate node types
    const validTypes = ['start', 'action', 'branch', 'end'];
    if (!validTypes.includes(workflow.type)) {
      return { isValid: false, error: 'Invalid node type found' };
    }

    // Recursive validation for child nodes
    const validateNode = (node) => {
      if (!node.id || !node.type || !node.label) {
        return false;
      }
      
      if (node.children) {
        return node.children.every(validateNode);
      }
      
      if (node.branches) {
        return Object.values(node.branches).flat().every(validateNode);
      }
      
      return true;
    };

    if (!validateNode(workflow)) {
      return { isValid: false, error: 'Invalid node structure found in workflow' };
    }

    return { isValid: true };
  } catch (error) {
    return { isValid: false, error: 'Failed to validate workflow data' };
  }
};

// Count total nodes in workflow
const countNodes = (workflow) => {
  let count = 1; // Count current node
  
  if (workflow.children) {
    workflow.children.forEach(child => {
      count += countNodes(child);
    });
  }
  
  if (workflow.branches) {
    Object.values(workflow.branches).flat().forEach(child => {
      count += countNodes(child);
    });
  }
  
  return count;
};

// Generate workflow summary
export const generateWorkflowSummary = (workflow) => {
  const summary = {
    totalNodes: countNodes(workflow),
    nodeTypes: { start: 0, action: 0, branch: 0, end: 0 },
    maxDepth: 0
  };

  const analyzeNode = (node, depth = 0) => {
    summary.maxDepth = Math.max(summary.maxDepth, depth);
    summary.nodeTypes[node.type] = (summary.nodeTypes[node.type] || 0) + 1;

    if (node.children) {
      node.children.forEach(child => analyzeNode(child, depth + 1));
    }
    
    if (node.branches) {
      Object.values(node.branches).flat().forEach(child => analyzeNode(child, depth + 1));
    }
  };

  analyzeNode(workflow);
  return summary;
};