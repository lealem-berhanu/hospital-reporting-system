import React, { useState, useEffect } from 'react';
import api from '../api';

const ETHIOPIAN_MONTHS = ['Meskerem','Tikemet','Hidar','Tahisas','Tir','Yekatit','Megabit','Miyaziya','Genbot','Sene','Hamle','Nehasie'];

const IPDForm = () => {
  const [masters, setMasters] = useState({ diseases: [], departments: [] });
  const [formData, setFormData] = useState({
    unitId: '',
    diseaseId: '',
    period: '2024-09', // Default period
    ethMonth: 'Meskerem',
    cases: '',
    deaths: '',
  });

  useEffect(() => {
    const fetchMasters = async () => {
      const { data } = await api.get('/masters');
      setMasters(data);
    };
    fetchMasters();
  }, []);
  
  const ipdUnits = masters.departments
    .flatMap(d => d.units)
    .filter(u => u.serviceType === 'IPD');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/ipd', formData);
      alert('Record saved successfully!');
      setFormData(prev => ({ ...prev, cases: '', deaths: '' }));
    } catch (err) {
      alert('Failed to save record.');
    }
  };

  return (
    <div className="bg-white p-8 rounded-lg shadow-lg max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-6 text-gray-700">IPD Record Entry</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-600">Service Unit</label>
          <select value={formData.unitId} onChange={e => setFormData({...formData, unitId: e.target.value})} required className="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm">
            <option value="">Select Unit</option>
            {ipdUnits.map(u => <option key={u.id} value={u.id}>{u.name}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-600">Disease</label>
          <select value={formData.diseaseId} onChange={e => setFormData({...formData, diseaseId: e.target.value})} required className="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm">
            <option value="">Select Disease</option>
            {masters.diseases.map(d => <option key={d.id} value={d.id}>{d.name}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-600">Ethiopian Month</label>
          <select value={formData.ethMonth} onChange={e => setFormData({...formData, ethMonth: e.target.value})} required className="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm">
            {ETHIOPIAN_MONTHS.map(m => <option key={m} value={m}>{m}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-600">Number of Cases</label>
          <input type="number" value={formData.cases} onChange={e => setFormData({...formData, cases: e.target.value})} required className="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-600">Number of Deaths</label>
          <input type="number" value={formData.deaths} onChange={e => setFormData({...formData, deaths: e.target.value})} required className="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm" />
        </div>
        <button type="submit" className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 font-semibold">
          Save Record
        </button>
      </form>
    </div>
  );
};
export default IPDForm;
