import React, { useState, useEffect } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

const Stats = () => {

  const [counts, setCounts] = useState({ Text: 5, Call: 3, Video: 4 });

  useEffect(() => {
    const savedLogs = JSON.parse(localStorage.getItem('customTimeline')) || [];
 
    let textCount = 5;
    let callCount = 3;
    let videoCount = 4;

    savedLogs.forEach(log => {
      if (log.type === 'Text') textCount++;
      if (log.type === 'Call') callCount++;
      if (log.type === 'Video') videoCount++;
    });

    setCounts({ Text: textCount, Call: callCount, Video: videoCount });
  }, []);

  const data = [
    { name: 'Text', value: counts.Text, color: '#a855f7' },
    { name: 'Call', value: counts.Call, color: '#14532d' },  
    { name: 'Video', value: counts.Video, color: '#22c55e' }, 
  ];

  return (
    <div className="max-w-4xl w-full mx-auto px-6 py-12">
      <h1 className="text-3xl font-bold text-[#111827] mb-8">Friendship Analytics</h1>


      <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 max-w-3xl mx-auto">
        <h3 className="text-gray-500 text-sm font-semibold mb-4">By Interaction Type</h3>

        <div className="w-full h-72 flex flex-col items-center justify-center relative">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={75}
                outerRadius={100}
                paddingAngle={5}
                dataKey="value"
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} stroke="none" />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{ backgroundColor: '#fff', borderRadius: '8px', border: '1px solid #e5e7eb' }}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="flex justify-center gap-6 mt-4 text-xs font-medium text-gray-500">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#a855f7]"></span>
              <span>Text</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#14532d]"></span>
              <span>Call</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#22c55e]"></span>
              <span>Video</span>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Stats;