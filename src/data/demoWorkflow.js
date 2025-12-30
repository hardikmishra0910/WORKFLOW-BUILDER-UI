import { NODE_TYPES, createNode } from '../types/workflow';

// Create a demo workflow for testing
export const createDemoWorkflow = () => {
  const startNode = createNode(NODE_TYPES.START, 'Start Process', 'demo_start');
  
  const checkUserNode = createNode(NODE_TYPES.BRANCH, 'User Authenticated?', 'demo_check_user');
  const loginNode = createNode(NODE_TYPES.ACTION, 'Redirect to Login', 'demo_login');
  const processDataNode = createNode(NODE_TYPES.ACTION, 'Process User Data', 'demo_process');
  const validateDataNode = createNode(NODE_TYPES.BRANCH, 'Data Valid?', 'demo_validate');
  const saveDataNode = createNode(NODE_TYPES.ACTION, 'Save to Database', 'demo_save');
  const errorNode = createNode(NODE_TYPES.ACTION, 'Show Error Message', 'demo_error');
  const successNode = createNode(NODE_TYPES.END, 'Success', 'demo_success');
  const loginEndNode = createNode(NODE_TYPES.END, 'Login Required', 'demo_login_end');
  const errorEndNode = createNode(NODE_TYPES.END, 'Error End', 'demo_error_end');

  // Build the workflow structure
  startNode.children = [checkUserNode];
  
  checkUserNode.branches = {
    true: [processDataNode],
    false: [loginNode]
  };
  
  loginNode.children = [loginEndNode];
  
  processDataNode.children = [validateDataNode];
  
  validateDataNode.branches = {
    true: [saveDataNode],
    false: [errorNode]
  };
  
  saveDataNode.children = [successNode];
  errorNode.children = [errorEndNode];

  return startNode;
};