import React, {useState} from 'react';
import { useDashboard } from './DashboardProvider';
import { PhoneCall,Trash } from "lucide-react";

const Interested = () => {
 const { dailyData, selectedDate, deleteCall, updateCallStatus } =
     useDashboard();
   const [selectedStatuses, setSelectedStatuses] = useState({});
   const callbacks =
     dailyData[selectedDate]?.callHistory?.total.filter(
       (c) => c.status === "fresh"
     ) || [];
 
   if (callbacks.length === 0)
     return (
       <div className="text-center py-10 text-gray-500 text-lg">
         No callbacks for <span className="font-semibold">{selectedDate}</span>
       </div>
     );
 
   return (
     <div className=" max-w-5xl mx-auto">
      <div className="flex justify-between items-center mb-6">
   <h2 className="text-2xl font-bold text-gray-800">
     Intrested Calling – <span className="text-blue-600">{selectedDate}</span>
   </h2>
 
   <div className="flex gap-4">
     <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
       Fetch
     </button>
     <button className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700">
       Remove
     </button>
   </div>
 </div>
 
 
       <div className="overflow-x-auto bg-white shadow-lg rounded-xl border">
         <table className="w-full text-left border-collapse">
           <thead className="bg-gray-100 text-gray-700 text-sm uppercase">
             <tr>
               <th className="p-3 border">Lead Id</th>
               <th className="p-3 border">Number</th>
               <th className="p-3 border">Name</th>
               <th className="p-3 border">Location</th>
               <th className="p-3 border text-center">Status</th>
               <th className="p-3 border ">Action</th>

             </tr>
           </thead>
 
           <tbody className="text-gray-800">
             {callbacks.map((c, index) => (
               <tr
                 key={c.id}
                 className={`hover:bg-gray-50 transition ${
                   index % 2 === 0 ? "bg-white" : "bg-gray-50"
                 }`}
               >
                 <td className="p-3 border">{c.id}</td>
                 <td className="p-3 border">
   <div className="flex items-center gap-2">
     <PhoneCall className="w-4 h-4 text-gray-600" />
     <span>{c.number}</span>
   </div>
 </td>
 
                 <td className="p-3 border">{c.customer}</td>
                 <td className="p-3 border">{c.loction}</td>
 
                 <td className="p-3 border text-center">
                   <select
                     value={selectedStatuses[c.id] || c.status}
                     onChange={(e) => {
                       const newStatus = e.target.value;
                       setSelectedStatuses((prev) => ({
                         ...prev,
                         [c.id]: newStatus,
                       }));
                       updateCallStatus(c.id, newStatus);
                     }}
                     className="px-3 py-1.5 bg-white border border-gray-300 text-gray-700 text-sm rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                   >
                     <option value="interested">Interested</option>
                     <option value="client">Client</option>
                     <option value="npc">NPC</option>
                     <option value="notInterested">Not Interested</option>
                     <option value="callback">Callback</option>
                   </select>
                 </td>
                  <td className="p-3 border  justify-center"><Trash className="w-5 h-5 text-red-600" /></td>
                 
               </tr>
             ))}
           </tbody>
         </table>
       </div>
     </div>
   );
};

export default Interested;
