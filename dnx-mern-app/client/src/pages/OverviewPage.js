import React, { useEffect, useState } from 'react';
import axios from 'axios';

function OverviewPage() {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    axios.get('/api/tasks/me', { headers: { Authorization: 'Bearer ' + localStorage.getItem('token') }})
      .then(res => setTasks(res.data))
      .catch(() => {});
  }, []);

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Overview</h2>
      <div className="grid grid-cols-2 gap-4">
        {tasks.map(t => (
          <div key={t._id} className="p-4 bg-white rounded-xl shadow">
            <h3 className="font-semibold">{t.title}</h3>
            <p className="text-sm text-gray-500">{t.description}</p>
            <div className="mt-2 h-2 bg-gray-200 rounded">
              <div className="h-2 bg-blue-500 rounded" style={{width: t.progress + '%'}}></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default OverviewPage;