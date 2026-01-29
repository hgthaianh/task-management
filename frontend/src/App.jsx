import React from 'react';
import TaskTree from './components/TaskTree';

function App() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans">
      <div className="container mx-auto py-12">
        <TaskTree />
      </div>
    </div>
  );
}

export default App;
