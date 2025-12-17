import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard, LogOut,
  PhoneCall,
  HeartHandshake,
  Users,
  AlarmClock,
  FileSpreadsheet
} from "lucide-react";

const sidebar = () => {
    const navItems = [
  { icon: LayoutDashboard, label: "Dashboard", path: "/" },

  // Fresh Calling → PhoneCall
  { icon: PhoneCall, label: "Fresh Calling", path: "/fresh" },

  // Interested → HeartHandshake
  { icon: HeartHandshake, label: "Interested", path: "/intrested" },

  // Clients → Users
  { icon: Users, label: "Clients", path: "/clients" },

  // Callback → RotateCcw or AlarmClock
  { icon: AlarmClock, label: "Call Back", path: "/callback" },

  // Sheet → FileSpreadsheet
  { icon: FileSpreadsheet, label: "Sheet", path: "/sheet" },
];


    return (
        <aside className="w-64 bg-slate-900 text-white h-screen fixed left-0 top-0 flex flex-col shadow-xl z-50">
            <div className="p-6 border-b border-slate-800">
                <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-indigo-500 bg-clip-text text-transparent">
                    VorteXcube
                </h1>
            </div>

            <nav className="flex-1 p-4 space-y-2">
                {navItems.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        className={({ isActive }) =>
                            `flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 group ${isActive
                                ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20'
                                : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                            }`
                        }
                    >
                        <item.icon size={20} className="transition-transform group-hover:scale-110" />
                        <span className="font-medium">{item.label}</span>
                    </NavLink>
                ))}
            </nav>

            <div className="p-4 border-t border-slate-800">
                <button className="flex items-center gap-3 px-4 py-3 w-full text-slate-400 hover:text-red-400 hover:bg-slate-800 rounded-lg transition-all duration-200">
                    <LogOut size={20} />
                    <span className="font-medium">Logout</span>
                </button>
            </div>
        </aside>
    );
};

export default sidebar;
