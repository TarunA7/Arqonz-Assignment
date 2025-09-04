import React, { useEffect, useState } from 'react';
import axios from 'axios';

function MentorsPage() {
  const [mentors, setMentors] = useState([]);

  useEffect(() => {
    axios.get('/api/mentors')
      .then(res => setMentors(res.data))
      .catch(() => {});
  }, []);

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Explore Mentors</h2>
      <div className="grid grid-cols-3 gap-4">
        {mentors.map(m => (
          <div key={m._id} className="p-4 bg-white rounded-xl shadow">
            <div className="flex items-center space-x-3 mb-2">
              <img src={m.user?.avatarUrl || 'https://via.placeholder.com/40'} alt="" className="w-10 h-10 rounded-full" />
              <div>
                <h3 className="font-semibold">{m.user?.name}</h3>
                <p className="text-sm text-gray-500">{m.title}</p>
              </div>
            </div>
            <p className="text-sm text-gray-600 line-clamp-2">{m.bio}</p>
            <div className="mt-2 text-yellow-500">⭐ {m.rating.toFixed(1)} ({m.reviews} reviews)</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default MentorsPage;