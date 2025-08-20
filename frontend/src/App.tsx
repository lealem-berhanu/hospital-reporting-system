import React, { useState } from 'react';
import IPDForm from './pages/IPDForm';
import ExportPage from './pages/ExportPage';

function App() {
  const [activeTab, setActiveTab] = useState('ipd');

  const renderTab = () => {
    switch (activeTab) {
      case 'ipd': return <IPDForm />;
      case 'export': return <ExportPage />;
      default: return <IPDForm />;
    }
  }

  return (
    <div className="bg-gray-100 min-h-screen">
      <nav className="bg-blue-600 text-white p-4 shadow-md">
        <div className="container mx-auto flex gap-6">
          <button
            onClick={() => setActiveTab('ipd')}
            className={`px-4 py-2 rounded ${activeTab === 'ipd' ? 'bg-blue-800' : 'hover:bg-blue-700'}`}
          >
            IPD Data Entry
          </button>
          <button
            onClick={() => setActiveTab('export')}
            className={`px-4 py-2 rounded ${activeTab === 'export' ? 'bg-blue-800' : 'hover:bg-blue-700'}`}
          >
            Export Reports
          </button>
        </div>
      </nav>
      <main className="container mx-auto p-4 md:p-8">
        {renderTab()}
      </main>
    </div>
  )
}
export default App;
