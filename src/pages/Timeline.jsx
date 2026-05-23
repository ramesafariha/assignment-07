import React, { useState, useEffect } from 'react';

const Timeline = () => {
  const [timelineData, setTimelineData] = useState([]);
  
  const [filterType, setFilterType] = useState('all');

  const defaultLogs = [
    { id: 1, type: "Meetup", icon: "🤝", iconBg: "bg-amber-100 text-amber-600", person: "Tom Baker", date: "March 29, 2026" },
    { id: 2, type: "Text", icon: "💬", iconBg: "bg-purple-100 text-purple-600", person: "Sarah Chen", date: "March 28, 2026" },
    { id: 3, type: "Meetup", icon: "🤝", iconBg: "bg-amber-100 text-amber-600", person: "Olivia Martinez", date: "March 26, 2026" },
    { id: 4, type: "Video", icon: "📹", iconBg: "bg-blue-100 text-blue-600", person: "Aisha Patel", date: "March 23, 2026" },
    { id: 5, type: "Meetup", icon: "🤝", iconBg: "bg-amber-100 text-amber-600", person: "Sarah Chen", date: "March 21, 2026" },
    { id: 6, type: "Call", icon: "📞", iconBg: "bg-pink-100 text-pink-600", person: "Marcus Johnson", date: "March 19, 2026" },
    { id: 7, type: "Meetup", icon: "🤝", iconBg: "bg-amber-100 text-amber-600", person: "Aisha Patel", date: "March 17, 2026" },
    { id: 8, text: "Text", type: "Text", icon: "💬", iconBg: "bg-purple-100 text-purple-600", person: "Olivia Martinez", date: "March 13, 2026" },
    { id: 9, type: "Call", icon: "📞", iconBg: "bg-pink-100 text-pink-600", person: "Lisa Nakamura", date: "March 11, 2026" },
    { id: 10, type: "Call", icon: "📞", iconBg: "bg-pink-100 text-pink-600", person: "Sarah Chen", date: "March 11, 2026" },
    { id: 11, type: "Video", icon: "📹", iconBg: "bg-blue-100 text-blue-600", person: "Marcus Johnson", date: "March 6, 2026" },
    { id: 12, type: "Video", icon: "📹", iconBg: "bg-blue-100 text-blue-600", person: "Ryan O'Brien", date: "February 24, 2026" },
  ];

  useEffect(() => {
    const savedLogs = JSON.parse(localStorage.getItem('customTimeline')) || [];
    const formattedSavedLogs = savedLogs.map(log => {
      let icon = "🤝";
      let iconBg = "bg-amber-100 text-amber-600";
      
      if (log.type === "Call") {
        icon = "📞";
        iconBg = "bg-pink-100 text-pink-600";
      } else if (log.type === "Video") {
        icon = "📹";
        iconBg = "bg-blue-100 text-blue-600";
      } else if (log.type === "Text") {
        icon = "💬";
        iconBg = "bg-purple-100 text-purple-600";
      }

      return { ...log, icon, iconBg };
    });

    setTimelineData([...formattedSavedLogs, ...defaultLogs]);
  }, []);

  const filteredData = timelineData.filter((item) => {
    if (filterType === 'all') return true; 
    return item.type === filterType; 
  });

  return (
    <div className="max-w-4xl w-full mx-auto px-6 py-12">
      <h1 className="text-3xl font-bold text-[#111827] mb-6">Timeline</h1>

      <div className="mb-8">
        <select 
          value={filterType}
          onChange={(e) => setFilterType(e.target.value)}
          className="bg-white border border-gray-200 text-gray-500 text-xs px-4 py-2.5 rounded-xl shadow-sm outline-none cursor-pointer hover:bg-gray-50 transition-colors"
        >
          <option value="all">Filter timeline (All)</option>
          <option value="Meetup">Meetup</option>
          <option value="Call">Call</option>
          <option value="Text">Text</option>
          <option value="Video">Video</option>
        </select>
      </div>
      <div className="flex flex-col gap-3">
        {filteredData.length > 0 ? (
          filteredData.map((item) => (
            <div 
              key={item.id}
              className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex items-center gap-4 hover:shadow-md transition-all"
            >
              <div className={`w-10 h-10 ${item.iconBg} rounded-xl flex items-center justify-center text-lg shadow-sm font-normal`}>
                {item.icon}
              </div>
              <div className="flex flex-col">
                <p className="text-gray-500 text-sm">
                  <span className="font-bold text-gray-800">{item.type}</span> with {item.person}
                </p>
                <p className="text-gray-400 text-xs mt-0.5">{item.date}</p>
              </div>
            </div>
          ))
        ) : (
          <p className="text-gray-400 text-sm text-center py-8">No timeline history found for this category.</p>
        )}
      </div>
    </div>
  );
};

export default Timeline;