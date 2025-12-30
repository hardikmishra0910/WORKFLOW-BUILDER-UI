import React from 'react';
import { createInitialWorkflow } from '../../types/workflow';
import { calculateNodePositions } from '../../utils/workflowUtils';

const TestWorkflow = () => {
  const testWorkflow = () => {
    const workflow = createInitialWorkflow();
    const positionedWorkflow = calculateNodePositions(workflow);
    console.log('Test workflow:', positionedWorkflow);
    return positionedWorkflow;
  };

  const workflow = testWorkflow();

  return (
    <div style={{ padding: '20px' }}>
      <h3>Test Workflow Structure</h3>
      <pre style={{ background: '#f5f5f5', padding: '10px', borderRadius: '4px' }}>
        {JSON.stringify(workflow, null, 2)}
      </pre>
    </div>
  );
};

export default TestWorkflow;