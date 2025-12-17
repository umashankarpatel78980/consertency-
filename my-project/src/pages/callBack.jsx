import React from 'react';
import { useDashboard } from './DashboardProvider';

const CallbackPage = () => {
  const { dailyData, selectedDate, deleteCall } = useDashboard();
  const callbacks = dailyData[selectedDate]?.callHistory?.callback || [];

  if (callbacks.length === 0)
    return (
      <div className="text-center py-10 text-gray-500 text-lg">
        No callbacks for <span className="font-semibold">{selectedDate}</span>
      </div>
    );

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">
        Callbacks – <span className="text-blue-600">{selectedDate}</span>
      </h2>

      <ul className="space-y-4">
        {callbacks.map((c) => (
          <li
            key={c.id}
            className="p-4 bg-white border rounded-xl shadow-sm hover:shadow-md transition flex items-center justify-between"
          >
            <div className="space-y-1">
              <p className="text-gray-800">
                <span className="font-semibold">Time:</span> {c.time}
              </p>
              <p className="text-gray-800">
                <span className="font-semibold">Customer:</span> {c.customer}
              </p>
              <p className="text-gray-800">
                <span className="font-semibold">Callback Time:</span> {c.callbackTime}
              </p>
              <p className="text-gray-800">
                <span className="font-semibold">Reason:</span> {c.reason}
              </p>
            </div>

            <button
              onClick={() => deleteCall(c.id)}
              className="ml-4 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default CallbackPage;
