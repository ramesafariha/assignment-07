import React from 'react';
import { Link } from 'react-router-dom'; 

const Homepage = () => {
  const friends = [
    { id: 1, name: "David Kim", lastSeen: "62d ago", tag: "WORK", status: "Almost Due", statusColor: "bg-[#efad44]" },
    { id: 2, name: "Emma Wilson", lastSeen: "62d ago", tag: "FAMILY", status: "Overdue", statusColor: "bg-red-500" },
    { id: 3, name: "Lisa Nakamura", lastSeen: "62d ago", tag: "WORK", status: "Overdue", statusColor: "bg-red-500" },
    { id: 4, name: "James Wright", lastSeen: "82d ago", tag: "HOBBY", tag2: "Overdue", status: "OverDue", statusColor: "bg-red-500" },
    { id: 5, name: "David Kim", lastSeen: "62d ago", tag: "WORK", status: "Overdue", statusColor: "bg-red-500" },
    { id: 6, name: "Emma Wilson", lastSeen: "62d ago", tag: "FAMILY", status: "On-Track", statusColor: "bg-[#244d3f]" },
    { id: 7, name: "Lisa Nakamura", lastSeen: "62d ago", tag: "HOBBY", status: "On-Track", statusColor: "bg-[#244d3f]" },
    { id: 8, name: "Jane Doe", lastSeen: "3d ago", tag: "HOBBY", tag2: "Overdue", status: "AlmostDue", statusColor: "bg-[#efad44]" },
    { id: 9, name: "David Kim", lastSeen: "62d ago", tag: "WORK", status: "Almost Due", statusColor: "bg-[#efad44]" },
    { id: 10, name: "Emma Wilson", lastSeen: "62d ago", tag: "FAMILY", status: "Overdue", statusColor: "bg-red-500" },
    { id: 11, name: "Lisa Nakamura", lastSeen: "62d ago", tag: "FRIENDS", status: "Overdue", statusColor: "bg-red-500" },
    { id: 12, name: "Dwight Schrute", lastSeen: "45d ago", tag: "Travel ", status: "On-Track", statusColor: "bg-[#244d3f]" },
  ];

  return (
    <div className="pb-16">
      {/* Hero Section */}
      <div className="bg-[#F8F9FA] py-16 px-4">
        <div className="text-center max-w-2xl mx-auto">
          <h1 className="text-4xl font-bold text-[#111827] mb-4">
            Friends to keep close in your life
          </h1>
          <p className="text-gray-500 text-sm leading-relaxed mb-8">
            Your personal shelf of meaningful connections. Browse, tend, and nurture the relationships that matter most.
          </p>
          <button className="bg-[#244d3f] text-white px-6 py-2 rounded-md font-bold flex items-center gap-2 mx-auto hover:bg-[#152e26] transition-all tracking-tighter cursor-pointer">
            <span>+</span> Add a Friend
          </button>
        </div>

        {/* Stats Cards */}
        <div className="max-w-5xl mx-auto mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 text-center">
            <h2 className="text-3xl font-bold text-[#244d3f]">10</h2>
            <p className="text-gray-400 text-sm mt-1">Total Friends</p>
          </div>
          <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 text-center">
            <h2 className="text-3xl font-bold text-[#244d3f]">3</h2>
            <p className="text-gray-400 text-sm mt-1">On Track</p>
          </div>
          <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 text-center">
            <h2 className="text-3xl font-bold text-[#244d3f]">6</h2>
            <p className="text-gray-400 text-sm mt-1">Need Attention</p>
          </div>
          <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 text-center">
            <h2 className="text-3xl font-bold text-[#244d3f]">12</h2>
            <p className="text-gray-400 text-sm mt-1">Interactions This Month</p>
          </div>
        </div>
      </div>

      {/* Your Friends Section */}
      <div className="max-w-5xl mx-auto px-6 py-12 bg-white rounded-3xl shadow-sm border border-gray-100 mt-12">
        <h2 className="text-xl font-bold text-[#1f2937] mb-8">Your Friends</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {friends.map((friend) => (
            <Link 
              key={friend.id} 
              to={`/friend/${friend.id}`} 
              className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl border border-gray-100 flex flex-col items-center transition-all cursor-pointer"
            >
              <div className="w-20 h-20 bg-gray-200 rounded-full mb-4 overflow-hidden border-2 border-gray-50">
                 <img src={`https://i.pravatar.cc/150?u=${friend.id}`} alt={friend.name} />
              </div>
              <h3 className="font-bold text-gray-800 text-lg">{friend.name}</h3>
              <p className="text-gray-400 text-xs mb-3">{friend.lastSeen}</p>
              <div className="flex gap-2 mb-4">
                <span className="bg-green-100 text-green-700 text-[10px] font-bold px-3 py-1 rounded-full uppercase">
                  {friend.tag}
                </span>
                {friend.tag2 && (
                  <span className="bg-green-100 text-green-700 text-[10px] font-bold px-3 py-1 rounded-full uppercase">
                    {friend.tag2}
                  </span>
                )}
              </div>
              <div className={`${friend.statusColor} text-white text-[10px] font-bold px-4 py-1 rounded-full shadow-sm`}>
                {friend.status}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Homepage;