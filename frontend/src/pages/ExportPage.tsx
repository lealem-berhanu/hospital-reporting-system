import React, { useState } from 'react';
import api from '../api';

const ExportPage = () => {
  // For MVP, we use a single placeholder period to generate the full year report.
  // A real app would use a year selector.
  const [period, setPeriod] = useState('2024-09');
  const [loading, setLoading] = useState(false);

  const handleExport = async () => {
    setLoading(true);
    try {
      const response = await api.get(`/export/ipd/${period}`, { responseType: 'blob' });
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `IPD_Report_${period}.xlsx`);
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (error) {
      console.error("Export failed", error);
      alert("Failed to export the report.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white p-8 rounded-lg shadow-lg max-w-md mx-auto">
      <h1 className="text-2xl font-bold mb-6 text-gray-700">Export IPD Annual Report</h1>
      <p className="text-gray-600 mb-4">
        This will generate an Excel file matching the 2018 IPD format for all data entered for the selected reporting period.
      </p>
      <div>
        <label className="block text-sm font-medium text-gray-600 mb-2">Reporting Period (Year)</label>
        {/* In a real app, this would be a year dropdown, but for MVP we use a fixed value */}
        <input 
          type="text" 
          value={period}
          readOnly 
          className="w-full p-2 border border-gray-300 rounded-md bg-gray-100" 
        />
      </div>
      <button 
        onClick={handleExport}
        disabled={loading}
        className="mt-6 w-full bg-green-600 text-white py-2 px-4 rounded-md hover:bg-green-700 font-semibold disabled:bg-gray-400"
      >
        {loading ? 'Generating...' : 'Download Excel Report'}
      </button>
    </div>
  );
};

export default ExportPage;
