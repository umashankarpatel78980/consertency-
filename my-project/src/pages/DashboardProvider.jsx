import React, { createContext, useContext, useState, useMemo } from "react";

const DashboardContext = createContext(null);

export const DashboardProvider = ({ children }) => {
  const [selectedDate, setSelectedDate] = useState(
    new Date().toISOString().split("T")[0]
  );
  const [currentMonth, setCurrentMonth] = useState(new Date());

  const [dailyData, setDailyData] = useState({
    // ...existing code...
    "2025-12-12": {
      totalCalls: 45,
      interestedCalls: 12,
      callbacks: 8,
      clients: 5,
      attendance: "present",
      callHistory: {
        total: [
          {
            id: 1,
            number: "9876543210",
            customer: "Ramesh Kumar",
            time: "09:15",
            duration: "5 min",
            status: "fresh",
            location: "Indore",
            callbackTime: "24 december",
          },
          {
            id: 2,
            number: "9876543201",
            customer: "Priya Sharma",
            time: "09:45",
            duration: "3 min",
            status: "fresh",
            location: "Bhopal",
            callbackTime: "22 jan",
          },
          {
            id: 3,
            number: "9876512340",
            customer: "Amit Patel",
            time: "10:20",
            duration: "8 min",
            status: "fresh",
            location: "Ujjain",
            callbackTime: "",
          },
          {
            id: 4,
            number: "9876509876",
            customer: "Sneha Singh",
            time: "11:00",
            duration: "6 min",
            status: "fresh",
            location: "Dewas",
            callbackTime: "",
          },
          {
            id: 5,
            number: "9876598760",
            customer: "Raj Malhotra",
            time: "11:30",
            duration: "4 min",
            status: "ncu",
            location: "Indore",
            callbackTime: "",
          },
          {
            id: 6,
            number: "9876487654",
            customer: "Vikram Rao",
            time: "12:00",
            duration: "7 min",
            status: "notinterested",
            location: "Pune",
            callbackTime: "",
          },
          {
            id: 7,
            number: "9876478901",
            customer: "Anita Desai",
            time: "13:30",
            duration: "5 min",
            status: "ncu",
            location: "Ahmedabad",
            callbackTime: "",
          },
          {
            id: 8,
            number: "9876499990",
            customer: "Kiran Sharma",
            time: "14:15",
            duration: "9 min",
            status: "notinterested",
            location: "Mumbai",
            callbackTime: "",
          },
        ],
        interested: [
          {
            id: 1,
            time: "09:15",
            customer: "Ramesh Kumar",
            interest: "High",
            product: "Product A",
          },
          {
            id: 6,
            time: "12:00",
            customer: "Vikram Rao",
            interest: "Medium",
            product: "Product B",
          },
        ],
        callback: [
          {
            id: 2,
            time: "09:45",
            customer: "Priya Sharma",
            callbackTime: "15:00",
            reason: "Busy",
          },
          {
            id: 7,
            time: "13:30",
            customer: "Anita Desai",
            callbackTime: "17:00",
            reason: "Wants more info",
          },
        ],
        client: [
          {
            id: 3,
            time: "10:20",
            customer: "Amit Patel",
            product: "Product B",
            amount: "₹50,000",
          },
          {
            id: 8,
            time: "14:15",
            customer: "Kiran Sharma",
            product: "Product A",
            amount: "₹75,000",
          },
        ],
      },
    },
    // copy rest of the days from your existing file...
  });

  const activeDays = useMemo(() => {
    const year = currentMonth.getFullYear();
    const month = currentMonth.getMonth();

    const daysInMonth = new Date(year, month + 1, 0).getDate();

    const arr = [];
    for (let i = 1; i <= daysInMonth; i++) {
      const dateStr = `${year}-${(month + 1).toString().padStart(2, "0")}-${i
        .toString()
        .padStart(2, "0")}`;
      // Add dummy data for demonstration
      const dummyCalls = Math.floor(Math.random() * 50) + 10; // Random calls between 10-60
      arr.push({
        date: dateStr,
        totalCalls: dailyData[dateStr]?.totalCalls || dummyCalls,
      });
    }
    return arr;
  }, [currentMonth, dailyData]);

  

  const currentDayData = dailyData[selectedDate] || {
    totalCalls: 0,
    interestedCalls: 0,
    callbacks: 0,
    clients: 0,
    attendance: "absent",
    callHistory: { total: [], interested: [], callback: [], client: [] },
  };

  const navigateMonth = (direction) => {
    setCurrentMonth((prev) => {
      const newDate = new Date(prev);
      newDate.setMonth(prev.getMonth() + direction);
      return newDate;
    });
  };

  const markAttendance = (status) => {
    setDailyData((prev) => ({
      ...prev,
      [selectedDate]: {
        ...prev[selectedDate],
        attendance: status,
      },
    }));
  };

  const updateCallStatus = (callId, newStatus) => {
    setDailyData((prev) => {
      const updatedData = { ...prev };
      const dayData = updatedData[selectedDate];
      if (!dayData?.callHistory) return prev;

      const totalCallIndex = dayData.callHistory.total.findIndex(
        (call) => call.id === callId
      );
      if (totalCallIndex !== -1) {
        const oldStatus = dayData.callHistory.total[totalCallIndex].status;
        dayData.callHistory.total[totalCallIndex].status = newStatus;
        const call = dayData.callHistory.total[totalCallIndex];

        if (oldStatus === "interested") {
          dayData.callHistory.interested =
            dayData.callHistory.interested.filter((c) => c.id !== callId);
        } else if (oldStatus === "callback") {
          dayData.callHistory.callback = dayData.callHistory.callback.filter(
            (c) => c.id !== callId
          );
        } else if (oldStatus === "client") {
          dayData.callHistory.client = dayData.callHistory.client.filter(
            (c) => c.id !== callId
          );
        }

        if (newStatus === "interested") {
          dayData.callHistory.interested.push({
            id: call.id,
            time: call.time,
            customer: call.customer,
            interest: "Medium",
            product: "Product A",
          });
        } else if (newStatus === "callback") {
          dayData.callHistory.callback.push({
            id: call.id,
            time: call.time,
            customer: call.customer,
            callbackTime: "16:00",
            reason: "Follow up required",
          });
        } else if (newStatus === "client") {
          dayData.callHistory.client.push({
            id: call.id,
            time: call.time,
            customer: call.customer,
            product: "Product A",
            amount: "₹50,000",
          });
        }

        dayData.interestedCalls = dayData.callHistory.interested.length;
        dayData.callbacks = dayData.callHistory.callback.length;
        dayData.clients = dayData.callHistory.client.length;
      }

      return updatedData;
    });
  };

  const moveToClient = (callId) => {
    setDailyData((prev) => {
      const updatedData = { ...prev };
      const dayData = updatedData[selectedDate];
      if (!dayData?.callHistory) return prev;

      const interestedCall = dayData.callHistory.interested.find(
        (c) => c.id === callId
      );
      if (interestedCall) {
        dayData.callHistory.client.push({
          id: interestedCall.id,
          time: interestedCall.time,
          customer: interestedCall.customer,
          product: interestedCall.product,
          amount: "₹50,000",
        });

        const totalCallIndex = dayData.callHistory.total.findIndex(
          (c) => c.id === callId
        );
        if (totalCallIndex !== -1)
          dayData.callHistory.total[totalCallIndex].status = "client";

        dayData.callHistory.interested = dayData.callHistory.interested.filter(
          (c) => c.id !== callId
        );
        dayData.clients = dayData.callHistory.client.length;
        dayData.interestedCalls = dayData.callHistory.interested.length;
      }

      return updatedData;
    });
  };

  const deleteCall = (callId) => {
    setDailyData((prev) => {
      const updatedData = { ...prev };
      const dayData = updatedData[selectedDate];
      if (!dayData?.callHistory) return prev;

      dayData.callHistory.total = dayData.callHistory.total.filter(
        (c) => c.id !== callId
      );
      dayData.callHistory.interested = dayData.callHistory.interested.filter(
        (c) => c.id !== callId
      );
      dayData.callHistory.callback = dayData.callHistory.callback.filter(
        (c) => c.id !== callId
      );
      dayData.callHistory.client = dayData.callHistory.client.filter(
        (c) => c.id !== callId
      );

      dayData.totalCalls = dayData.callHistory.total.length;
      dayData.interestedCalls = dayData.callHistory.interested.length;
      dayData.callbacks = dayData.callHistory.callback.length;
      dayData.clients = dayData.callHistory.client.length;

      return updatedData;
    });
  };

  const value = useMemo(
    () => ({
      dailyData,
      setDailyData,
      selectedDate,
      setSelectedDate,
      currentDayData,
      currentMonth,
      setCurrentMonth,
      navigateMonth,
      markAttendance,
      updateCallStatus,
      moveToClient,
      deleteCall,
      activeDays,
    }),
    [dailyData, selectedDate, currentMonth,activeDays,]
  );

  return (
    <DashboardContext.Provider value={value}>
      {children}
    </DashboardContext.Provider>
  );
};

export const useDashboard = () => {
  const ctx = useContext(DashboardContext);
  if (!ctx)
    throw new Error("useDashboard must be used within DashboardProvider");
  return ctx;
};
