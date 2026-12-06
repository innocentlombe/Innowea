import React from 'react';
import { useApp } from '../context/AppContext';
import { Users, CheckCircle2, Clock, Award, ShieldCheck } from 'lucide-react';

export const HRModule: React.FC = () => {
  const { employees, updateEmployeeAttendance } = useApp();

  return (
    <div className="space-y-6 pb-12 animate-in fade-in duration-300">
      
      {/* Header */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 shadow-xl">
        <h2 className="text-xl font-extrabold text-zinc-100 flex items-center space-x-2">
          <Users className="w-6 h-6 text-amber-400" />
          <span>Human Resources & Attendance Management</span>
        </h2>
        <p className="text-xs text-zinc-400 mt-1">Supervise employee roles, attendance clock-in/out status, performance scores and payroll calculation.</p>
      </div>

      {/* Employees Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {employees.map(emp => (
          <div key={emp.id} className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 shadow-xl flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <img src={emp.avatar} alt={emp.name} className="w-14 h-14 rounded-full object-cover border-2 border-amber-500/50" />
              <div>
                <h3 className="text-sm font-bold text-zinc-100">{emp.name}</h3>
                <p className="text-xs text-amber-400 font-medium">{emp.role} • {emp.email}</p>
                <div className="flex items-center space-x-3 mt-2 text-xs">
                  <span className="text-zinc-400">Salary: <strong className="text-zinc-200">{emp.salary.toLocaleString()} MAD</strong></span>
                  <span className="text-zinc-400">Score: <strong className="text-emerald-400">{emp.performanceScore}/100</strong></span>
                </div>
              </div>
            </div>

            <div className="flex flex-col items-end space-y-2">
              <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                emp.attendanceStatus === 'Present' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30' :
                emp.attendanceStatus === 'On Leave' ? 'bg-blue-500/10 text-blue-400 border border-blue-500/30' :
                'bg-zinc-800 text-zinc-400'
              }`}>
                {emp.attendanceStatus}
              </span>

              <div className="flex space-x-1 mt-2">
                <button
                  onClick={() => updateEmployeeAttendance(emp.id, 'Present')}
                  className="px-2.5 py-1 rounded bg-zinc-950 border border-zinc-800 text-[10px] text-zinc-300 hover:text-emerald-400 font-semibold transition"
                >
                  Clock In
                </button>
                <button
                  onClick={() => updateEmployeeAttendance(emp.id, 'On Leave')}
                  className="px-2.5 py-1 rounded bg-zinc-950 border border-zinc-800 text-[10px] text-zinc-300 hover:text-blue-400 font-semibold transition"
                >
                  Leave
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
};
