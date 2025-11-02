import React, { useEffect, useState } from 'react';
import axios from 'axios';

const Reports = () => {
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get('http://localhost:3001/api/records')
      .then((response) => {
        setRecords(response.data);
        setLoading(false);
      })
      .catch((error) => {
        console.error('Error fetching records:', error);
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Loading...</p>;

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-2">Uploaded Excel Data</h2>
      <table className="table-auto border-collapse border border-gray-400 w-full">
        <thead>
          <tr>
            {records.length > 0 &&
              Object.keys(records[0]).map((key) => (
                <th key={key} className="border border-gray-400 px-4 py-2">{key}</th>
              ))}
          </tr>
        </thead>
        <tbody>
          {records.map((record, index) => (
            <tr key={index}>
              {Object.values(record).map((value, i) => (
                <td key={i} className="border border-gray-400 px-4 py-2">{value?.toString()}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};


export default Reports
