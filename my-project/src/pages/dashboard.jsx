import React, { useState, useEffect } from 'react';
import { Calendar, Phone, PhoneCall, PhoneIncoming, Clock, CheckCircle, XCircle, UserCheck, Trash2 } from 'lucide-react';
import { useDashboard } from './DashboardProvider';
import { useNavigate } from 'react-router-dom';
import MonthlyTargetGraph from './MonthlyTargetGraph';

// ...existing code...
const SalesEmployeeDashboard = () => {
  // UI-only local state stays here
  const [showHistory, setShowHistory] = useState(false);
  const [historyType, setHistoryType] = useState('');
  const [showAttendance, setShowAttendance] = useState(false);
  const [showCalendar, setShowCalendar] = useState(false);
  const navigate =useNavigate();
  // const [activeDays, setActiveDays] = useState([]);
  const [userTargetData, setUserTargetData] = useState(null);
const { activeDays } = useDashboard();
 // useEffect(() => {
//   if (userTargetData) {
//     setActiveDays(userTargetData.activeDays ?? []);
//   }
// }, [userTargetData]);



  // Get shared data + actions from context
  const {
    dailyData,
    selectedDate,
    setSelectedDate,
    currentDayData,
    currentMonth,
    navigateMonth,
    markAttendance,
    updateCallStatus,
    moveToClient,
    deleteCall
  } = useDashboard();

  // ...existing code...

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 ">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-gray-800">Sales Employee Dashboard</h1>
              <p className="text-gray-600 mt-1">Track your daily performance</p>
            </div>
            <button
              onClick={() => setShowAttendance(!showAttendance)}
              className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition"
            >
              <Calendar className="w-5 h-5" />
              Attendance
            </button>
          </div>
        </div>

        {/* Date Selector */}
        <div className="bg-white rounded-lg shadow-lg p-4 mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">Select Date</label>
          <input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            max={new Date().toISOString().split('T')[0]}
            className="w-full md:w-64 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
          />
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
          {/* Total Calls Card */}
          <div
            onClick={() => handleCardClick('total')}
            className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg shadow-lg p-6 text-white cursor-pointer transform hover:scale-105 transition"
          >
            <div className="flex items-center justify-between" onClick={()=>navigate("/fresh")}>
              <div>
                <p className="text-blue-100 text-sm font-medium">Fresh Calls</p>
                <p className="text-4xl font-bold mt-2">{currentDayData.totalCalls}</p>
                <p className="text-blue-100 text-xs mt-2">Click to view history</p>
              </div>
              <Phone className="w-12 h-12 text-blue-200" />
            </div>
          </div>

          {/* Interested Calls Card */}
          <div
            onClick={() => handleCardClick('interested')}
            className="bg-gradient-to-br from-green-500 to-green-600 rounded-lg shadow-lg p-6 text-white cursor-pointer transform hover:scale-105 transition"
          >
            <div className="flex items-center justify-between" onClick={()=>navigate("/intrested")}>
              <div>
                <p className="text-green-100 text-sm font-medium">Interested Calls</p>
                <p className="text-4xl font-bold mt-2">{currentDayData.interestedCalls}</p>
                <p className="text-green-100 text-xs mt-2">Click to view history</p>
              </div>
              <PhoneCall className="w-12 h-12 text-green-200" />
            </div>
          </div>

          {/* Callbacks Card */}
          <div
            onClick={() => handleCardClick('callback')}
            className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-lg shadow-lg p-6 text-white cursor-pointer transform hover:scale-105 transition"
          >
            <div className="flex items-center justify-between" onClick={()=>navigate("/callback")}>
              <div>
                <p className="text-orange-100 text-sm font-medium">Callbacks</p>
                <p className="text-4xl font-bold mt-2">{currentDayData.callbacks}</p>
                <p className="text-orange-100 text-xs mt-2">Click to view history</p>
              </div>
              <PhoneIncoming className="w-12 h-12 text-orange-200" />
            </div>
          </div>

          {/* Clients Card */}
          <div
            onClick={() => handleCardClick('client')}
            className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg shadow-lg p-6 text-white cursor-pointer transform hover:scale-105 transition"
          >
            <div className="flex items-center justify-between" onClick={()=>navigate("/client")}>
              <div>
                <p className="text-purple-100 text-sm font-medium">Clients</p>
                <p className="text-4xl font-bold mt-2">{currentDayData.clients}</p>
                <p className="text-purple-100 text-xs mt-2">Click to view history</p>
              </div>
              <UserCheck className="w-12 h-12 text-purple-200" />
            </div>
          </div>
        </div>

        {/* History Modal */}
        {showHistory && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg shadow-2xl max-w-6xl w-full max-h-[85vh] overflow-hidden">
              <div className="bg-indigo-600 text-white p-6 flex justify-between items-center">
                <h2 className="text-2xl font-bold">
                  {historyType === 'total' && 'Total Calls History'}
                  {historyType === 'interested' && 'Interested Calls History'}
                  {historyType === 'callback' && 'Callback History'}
                  {historyType === 'client' && 'Client History'}
                </h2>
                <button
                  onClick={() => setShowHistory(false)}
                  className="text-white hover:text-gray-200"
                >
                  <XCircle className="w-6 h-6" />
                </button>
              </div>
              
              <div className="p-6 overflow-y-auto max-h-[70vh]">
                <p className="text-gray-600 mb-4 font-semibold">Date: {selectedDate}</p>
                
                {getHistoryData().length === 0 ? (
                  <p className="text-center text-gray-500 py-8">No records found for this date</p>
                ) : (
                  <div className="space-y-4">
                    {getHistoryData().map((record, idx) => (
                      <div key={idx} className="bg-gray-50 rounded-lg p-5 border border-gray-200 hover:shadow-md transition">
                        {historyType === 'total' && (
                          <div>
                            <div className="grid grid-cols-1 md:grid-cols-5 gap-2 mb-4">
                              <div>
                                <p className="text-xs text-gray-500 mb-1">Time</p>
                                <p className="font-semibold text-gray-800">{record.time}</p>
                              </div>
                              <div>
                                <p className="text-xs text-gray-500 mb-1">Customer</p>
                                <p className="font-semibold text-gray-800">{record.customer}</p>
                              </div>
                              <div>
                                <p className="text-xs text-gray-500 mb-1">Duration</p>
                                <p className="font-semibold text-gray-800">{record.duration}</p>
                              </div>
                              <div>
                                <p className="text-xs text-gray-500 mb-1">Current Status</p>
                                <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${getStatusBadgeColor(record.status)}`}>
                                  {getStatusLabel(record.status)}
                                </span>
                              </div>
                              <div>
                                <p className="text-xs text-gray-500 mb-1">Change Status</p>
                                <select
                                  value={record.status}
                                  onChange={(e) => updateCallStatus(record.id, e.target.value)}
                                  className="w-full font-semibold border border-gray-300 rounded px-3 py-1.5 text-sm focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                                >
                                  <option value="interested">Interested</option>
                                  <option value="callback">Callback</option>
                                  <option value="client">Client</option>
                                  <option value="callcut">Call Cut</option>
                                  <option value="ncu">NCU</option>
                                </select>
                              </div>
                            </div>
                            <div className="flex justify-end pt-3 border-t border-gray-200">
                              <button
                                onClick={() => deleteCall(record.id)}
                                className="flex items-center gap-2 bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition text-sm font-medium"
                              >
                                <Trash2 className="w-4 h-4" />
                                Delete Call
                              </button>
                            </div>
                          </div>
                        )}
                        
                        {historyType === 'interested' && (
                          <div>
                            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
                              <div>
                                <p className="text-xs text-gray-500 mb-1">Time</p>
                                <p className="font-semibold text-gray-800">{record.time}</p>
                              </div>
                              <div>
                                <p className="text-xs text-gray-500 mb-1">Customer</p>
                                <p className="font-semibold text-gray-800">{record.customer}</p>
                              </div>
                              <div>
                                <p className="text-xs text-gray-500 mb-1">Interest Level</p>
                                <p className="font-semibold text-gray-800">{record.interest}</p>
                              </div>
                              <div>
                                <p className="text-xs text-gray-500 mb-1">Product</p>
                                <p className="font-semibold text-gray-800">{record.product}</p>
                              </div>
                            </div>
                            <div className="flex justify-end gap-3 pt-3 border-t border-gray-200">
                              <button
                                onClick={() => moveToClient(record.id)}
                                className="flex items-center gap-2 bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition text-sm font-medium"
                              >
                                <UserCheck className="w-4 h-4" />
                                Move to Client
                              </button>
                              <button
                                onClick={() => deleteCall(record.id)}
                                className="flex items-center gap-2 bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition text-sm font-medium"
                              >
                                <Trash2 className="w-4 h-4" />
                                Delete
                              </button>
                            </div>
                          </div>
                        )}
                        
                        {historyType === 'callback' && (
                          <div>
                            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
                              <div>
                                <p className="text-xs text-gray-500 mb-1">Time</p>
                                <p className="font-semibold text-gray-800">{record.time}</p>
                              </div>
                              <div>
                                <p className="text-xs text-gray-500 mb-1">Customer</p>
                                <p className="font-semibold text-gray-800">{record.customer}</p>
                              </div>
                              <div>
                                <p className="text-xs text-gray-500 mb-1">Callback Time</p>
                                <p className="font-semibold text-gray-800">{record.callbackTime}</p>
                              </div>
                              <div>
                                <p className="text-xs text-gray-500 mb-1">Reason</p>
                                <p className="font-semibold text-gray-800">{record.reason}</p>
                              </div>
                            </div>
                            <div className="flex justify-end pt-3 border-t border-gray-200">
                              <button
                                onClick={() => deleteCall(record.id)}
                                className="flex items-center gap-2 bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition text-sm font-medium"
                              >
                                <Trash2 className="w-4 h-4" />
                                Delete
                              </button>
                            </div>
                          </div>
                        )}
                        
                        {historyType === 'client' && (
                          <div>
                            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
                              <div>
                                <p className="text-xs text-gray-500 mb-1">Time</p>
                                <p className="font-semibold text-gray-800">{record.time}</p>
                              </div>
                              <div>
                                <p className="text-xs text-gray-500 mb-1">Customer</p>
                                <p className="font-semibold text-gray-800">{record.customer}</p>
                              </div>
                              <div>
                                <p className="text-xs text-gray-500 mb-1">Product</p>
                                <p className="font-semibold text-gray-800">{record.product}</p>
                              </div>
                              <div>
                                <p className="text-xs text-gray-500 mb-1">Amount</p>
                                <p className="font-semibold text-green-600 text-lg">{record.amount}</p>
                              </div>
                            </div>
                            <div className="flex justify-end pt-3 border-t border-gray-200">
                              <button
                                onClick={() => deleteCall(record.id)}
                                className="flex items-center gap-2 bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition text-sm font-medium"
                              >
                                <Trash2 className="w-4 h-4" />
                                Delete
                              </button>
                            </div>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Attendance Modal */}
        {showAttendance && !showCalendar && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg shadow-2xl max-w-2xl w-full">
              <div className="bg-indigo-600 text-white p-6 flex justify-between items-center">
                <h2 className="text-2xl font-bold">Mark Attendance</h2>
                <button
                  onClick={() => setShowAttendance(false)}
                  className="text-white hover:text-gray-200"
                >
                  <XCircle className="w-6 h-6" />
                </button>
              </div>
              
              <div className="p-6">
                <p className="text-gray-600 mb-6">Selected Date: {selectedDate}</p>
                
                <div className="flex gap-4 justify-center mb-6">
                  <button
                    onClick={() => {
                      markAttendance('present');
                    }}
                    className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition ${
                      currentDayData.attendance === 'present'
                        ? 'bg-green-600 text-white'
                        : 'bg-gray-200 text-gray-700 hover:bg-green-100'
                    }`}>
                    <CheckCircle className="w-5 h-5" />
                    Present
                  </button>
                  
                  <button
                    onClick={() => {
                      markAttendance('absent');
                    }}
                    className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition ${
                      currentDayData.attendance === 'absent'
                        ? 'bg-red-600 text-white'
                        : 'bg-gray-200 text-gray-700 hover:bg-red-100'
                    }`}>
                    <XCircle className="w-5 h-5" />
                    Absent
                  </button>

                  <button
                    onClick={() => {
                      markAttendance('half-day');
                    }}
                    className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition ${
                      currentDayData.attendance === 'half-day'
                        ? 'bg-yellow-600 text-white'
                        : 'bg-gray-200 text-gray-700 hover:bg-yellow-100'
                    }`}>
                    <Clock className="w-5 h-5" />
                    Half Day
                  </button>

                  <button
                    onClick={() => {
                      markAttendance('holiday');
                    }}
                    className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition ${
                      currentDayData.attendance === 'holiday'
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-200 text-gray-700 hover:bg-blue-100'
                    }`}>
                    <Calendar className="w-5 h-5" />
                    Holiday
                  </button>
                </div>
                
                <div className="mt-6 p-4 bg-gray-50 rounded-lg">
                  <p className="text-sm text-gray-600">
                    Current Status: <span className={`font-semibold ${
                      currentDayData.attendance === 'present' ? 'text-green-600' : 
                      currentDayData.attendance === 'absent' ? 'text-red-600' :
                      currentDayData.attendance === 'half-day' ? 'text-yellow-600' :
                      'text-blue-600'
                    }`}>
                      {currentDayData.attendance === 'present' ? 'Present' : 
                       currentDayData.attendance === 'absent' ? 'Absent' :
                       currentDayData.attendance === 'half-day' ? 'Half Day' :
                       'Holiday'}
                    </span>
                  </p>
                </div>

                <div className="mt-6 flex justify-center">
                  <button
                    onClick={() => setShowCalendar(true)}
                    className="bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 transition flex items-center gap-2"
                  >
                    <Calendar className="w-5 h-5" />
                    View Full Month Calendar
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Calendar View Modal */}
        {showCalendar && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-auto">
              <div className="bg-indigo-600 text-white p-6 flex justify-between items-center sticky top-0">
                <h2 className="text-2xl font-bold">Attendance Calendar</h2>
                <button
                  onClick={() => {
                    setShowCalendar(false);
                    setShowAttendance(false);
                  }}
                  className="text-white hover:text-gray-200"
                >
                  <XCircle className="w-6 h-6" />
                </button>
              </div>
              
              <div className="p-6">
                {/* Month Navigation */}
                <div className="flex justify-between items-center mb-6">
                  <button
                    onClick={() => navigateMonth(-1)}
                    className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition"
                  >
                    ← Previous
                  </button>
                  <h3 className="text-xl font-bold text-gray-800">
                    {currentMonth.toLocaleString('default', { month: 'long', year: 'numeric' })}
                  </h3>
                  <button
                    onClick={() => navigateMonth(1)}
                    className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition"
                  >
                    Next →
                  </button>
                </div>

                {/* Calendar Grid */}
                <div className="bg-white rounded-lg border border-gray-200">
                  {/* Weekday Headers */}
                  <div className="grid grid-cols-7 bg-gray-100">
                    {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                      <div key={day} className="p-3 text-center font-semibold text-gray-700 border-b border-gray-200">
                        {day}
                      </div>
                    ))}
                  </div>

                  {/* Calendar Days */}
                  <div className="grid grid-cols-7">
                    {(() => {
                      const { daysInMonth, startingDayOfWeek, year, month } = getDaysInMonth(currentMonth);
                      const days = [];
                      
                      // Empty cells before first day
                      for (let i = 0; i < startingDayOfWeek; i++) {
                        days.push(
                          <div key={`empty-${i}`} className="p-3 min-h-[80px] border-b border-r border-gray-200 bg-gray-50"></div>
                        );
                      }
                      
                      // Days of month
                      for (let day = 1; day <= daysInMonth; day++) {
                        const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
                        const dayData = dailyData[dateStr];
                        const attendance = dayData?.attendance || '';
                        
                        days.push(
                          <div
                            key={day}
                            className="p-3 min-h-[80px] border-b border-r border-gray-200 hover:bg-gray-50 transition"
                          >
                            <div className="flex flex-col h-full">
                              <span className="text-sm font-semibold text-gray-700 mb-2">{day}</span>
                              {attendance && (
                                <div className={`mt-auto ${getAttendanceColor(attendance)} rounded px-2 py-1 text-xs font-bold text-center`}>
                                  {getAttendanceLabel(attendance)} - {
                                    attendance === 'present' ? 'Present' :
                                    attendance === 'absent' ? 'Absent' :
                                    attendance === 'half-day' ? 'Half Day' :
                                    'Holiday'
                                  }
                                </div>
                              )}
                            </div>
                          </div>
                        );
                      }
                      
                      return days;
                    })()}
                  </div>
                </div>

                {/* Legend */}
                <div className="mt-6 bg-gray-50 rounded-lg p-4">
                  <h4 className="font-semibold text-gray-800 mb-3">Legend:</h4>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 bg-green-500 rounded flex items-center justify-center text-white font-bold text-sm">P</div>
                      <span className="text-sm text-gray-700">Present</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 bg-red-500 rounded flex items-center justify-center text-white font-bold text-sm">A</div>
                      <span className="text-sm text-gray-700">Absent</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 bg-yellow-500 rounded flex items-center justify-center text-white font-bold text-sm">H</div>
                      <span className="text-sm text-gray-700">Half Day</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 bg-blue-500 rounded flex items-center justify-center text-white font-bold text-sm">L</div>
                      <span className="text-sm text-gray-700">Holiday</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Current Day Attendance Status */}
        <div className="bg-white rounded-lg shadow-lg p-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold text-gray-800">Today's Attendance</h3>
            <button
              onClick={() => setShowAttendance(true)}
              className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition flex items-center gap-2"
            >
              <Calendar className="w-4 h-4" />
              View Full Calendar
            </button>
          </div>
          <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full ${
            currentDayData.attendance === 'present' 
              ? 'bg-green-100 text-green-800' 
              : 'bg-red-100 text-red-800'
          }`}>
            {currentDayData.attendance === 'present' ? (
              <CheckCircle className="w-5 h-5" />
            ) : (
              <XCircle className="w-5 h-5" />
            )}
            <span className="font-semibold capitalize">{currentDayData.attendance}</span>
          </div>
        </div>
        <MonthlyTargetGraph activeDays={activeDays} />
      </div>
    </div>
  );
};

export default SalesEmployeeDashboard;