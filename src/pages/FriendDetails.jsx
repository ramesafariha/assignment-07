import React, { useState } from 'react'; 
import { useParams } from 'react-router-dom';



const FriendDetails = () => {
  const { id } = useParams();

  const [showPopup, setShowPopup] = useState(false);
  const [popupMessage, setPopupMessage] = useState("");

 const handleCall = (type) => {
    let typeText = "";
    if (type === 'audio') {
      setPopupMessage("Calling Emma Wilson");
      typeText = "Call";
    } else if (type === 'video') {
      setPopupMessage("Starting Video Call with Emma Wilson");
      typeText = "Video";
    }
    setShowPopup(true);

    
    const today = new Date();
    const formattedDate = today.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
    
    const newActivity = {
      id: Date.now(), 
      type: typeText,
      person: friend.name, 
      date: formattedDate
    };

    const existingLogs = JSON.parse(localStorage.getItem('customTimeline')) || [];
    localStorage.setItem('customTimeline', JSON.stringify([newActivity, ...existingLogs]));

    setTimeout(() => {
      setShowPopup(false);
    }, 3000);
  };

  const friend = {
    id: id,
    name: "Emma Wilson",
    status: "Overdue",
    statusColor: "bg-red-500",
    tag: "FAMILY",
    quote: '"Former colleague, great mentor"',
    preferredContact: "Preferred: email",
    daysSinceContact: 62,
    goalDays: 30,
    nextDue: "Feb 27, 2026"
  };

  return (
    <div className="max-w-5xl w-full mx-auto px-6 py-12 relative">
      
      
      {showPopup && (
        <div className="fixed inset-0 flex items-center justify-center z- bg-black/40 backdrop-blur-sm">
          <div className="bg-[#244d3f] text-white px-8 py-6 rounded-2xl shadow-2xl flex flex-col items-center gap-4 border border-emerald-600 max-w-sm w-full mx-4 animate-bounce">
            
            
            <div className="relative flex h-4 w-4 mt-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-4 w-4 bg-red-500"></span>
            </div>

            
            <span className="font-bold text-base tracking-wide text-center">{popupMessage}</span>
            
            
            <button 
              onClick={() => setShowPopup(false)} 
              className="w-full mt-2 py-2 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-xl cursor-pointer transition-colors text-sm shadow-md"
            >
              End Call
            </button>
          </div>
        </div>
      )}

     
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
        
        
        <div className="md:col-span-1 flex flex-col gap-4">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center text-center">
            <div className="w-24 h-24 bg-gray-200 rounded-full mb-4 overflow-hidden border-2 border-gray-50">
              <img src={`https://i.pravatar.cc/150?u=${id}`} alt={friend.name} className="w-full h-full object-cover" />
            </div>
            <h2 className="text-xl font-bold text-gray-800 mb-1">{friend.name}</h2>
            <span className={`${friend.statusColor} text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase mb-2 shadow-sm`}>
              {friend.status}
            </span>
            <span className="bg-green-100 text-green-700 text-[10px] font-bold px-3 py-0.5 rounded-full uppercase mb-4">
              {friend.tag}
            </span>
            <p className="text-gray-500 text-sm italic mb-1 px-4">{friend.quote}</p>
            <p className="text-gray-400 text-xs">{friend.preferredContact}</p>
          </div>

          <div className="flex flex-col gap-2">
            <button className="bg-white hover:bg-gray-50 text-gray-700 font-medium py-2.5 px-4 rounded-xl shadow-sm border border-gray-200 flex items-center justify-center gap-2 text-sm transition-all cursor-pointer">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4 text-gray-500"><path strokeLinecap="round" strokeLinejoin="round" d="M14.857 17.082a23.848 23.848 0 0 0 5.454-1.31A8.967 8.967 0 0 1 18 9.75V9A6 6 0 0 0 6 9v.75a8.967 8.967 0 0 1-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 0 1-5.714 0m5.714 0a3 3 0 1 1-5.714 0" /></svg>
              Snooze 2 Weeks
            </button>
            <button className="bg-white hover:bg-gray-50 text-gray-700 font-medium py-2.5 px-4 rounded-xl shadow-sm border border-gray-200 flex items-center justify-center gap-2 text-sm transition-all cursor-pointer">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4 text-gray-500"><path strokeLinecap="round" strokeLinejoin="round" d="M20.25 7.5l-.625 10.632a2.25 2.25 0 0 1-2.247 2.118H6.622a2.25 2.25 0 0 1-2.247-2.118L3.75 7.5M10 11.25h4M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z" /></svg>
              Archive
            </button>
            <button className="bg-white hover:bg-red-50 text-red-500 font-medium py-2.5 px-4 rounded-xl shadow-sm border border-gray-200 flex items-center justify-center gap-2 text-sm transition-all cursor-pointer">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4 text-red-400"><path strokeLinecap="round" strokeLinejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" /></svg>
              Delete
            </button>
          </div>
        </div>
        <div className="md:col-span-2 flex flex-col gap-6">
          <div className="grid grid-cols-3 gap-4">
            <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 text-center">
              <h3 className="text-3xl font-bold text-[#244d3f]">{friend.daysSinceContact}</h3>
              <p className="text-gray-400 text-xs mt-1">Days Since Contact</p>
            </div>
            <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 text-center">
              <h3 className="text-3xl font-bold text-[#244d3f]">{friend.goalDays}</h3>
              <p className="text-gray-400 text-xs mt-1">Goal (Days)</p>
            </div>
            <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 text-center">
              <h3 className="text-xl font-bold text-[#244d3f] pt-1.5">{friend.nextDue}</h3>
              <p className="text-gray-400 text-xs mt-2">Next Due</p>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex justify-between items-center">
            <div>
              <h4 className="font-bold text-gray-700 text-sm mb-1">Relationship Goal</h4>
              <p className="text-gray-500 text-sm">Connect every <span className="font-bold text-gray-800">{friend.goalDays} days</span></p>
            </div>
            <button className="bg-gray-50 hover:bg-gray-100 text-gray-600 px-3 py-1 rounded-md border border-gray-200 text-xs font-semibold cursor-pointer transition-colors">Edit</button>
          </div>
       
       <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <h4 className="font-bold text-gray-700 text-sm mb-4">Quick Check-In</h4>
            <div className="grid grid-cols-3 gap-4">
              
              {/* Call Btn */}
              <button 
                onClick={() => handleCall('audio')}
                className="bg-gray-50 hover:bg-gray-100 p-4 rounded-xl border border-gray-100 flex flex-col items-center justify-center gap-2 cursor-pointer transition-all"
              >
        
                <div className="w-6 h-6 flex items-center justify-center">
                  <img src="/assets/call.png" alt="" className="w-full h-full object-contain" />
                </div>
                <span className="text-gray-600 text-xs font-medium mt-1">Call</span>
              </button>

              {/*Text Btn */}
              <button className="bg-gray-50 hover:bg-gray-100 p-4 rounded-xl border border-gray-100 flex flex-col items-center justify-center gap-2 cursor-pointer transition-all">
                
                <div className="w-6 h-6 flex items-center justify-center">
                  <img src="/assets/text.png" alt="Text" className="w-full h-full object-contain" />
                </div>
                <span className="text-gray-600 text-xs font-medium mt-1">Text</span>
              </button>

              {/* Video Btn */}
              <button 
                onClick={() => handleCall('video')}
                className="bg-gray-50 hover:bg-gray-100 p-4 rounded-xl border border-gray-100 flex flex-col items-center justify-center gap-2 cursor-pointer transition-all"
              >
               
                <div className="w-6 h-6 flex items-center justify-center">
                  <img src="/assets/video.png" alt="Video" className="w-full h-full object-contain" />
                </div>
                <span className="text-gray-600 text-xs font-medium mt-1">Video</span>
              </button>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default FriendDetails;