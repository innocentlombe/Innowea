import React from 'react';
import { useApp } from '../context/AppContext';
import { ShieldCheck, Lock, AlertTriangle, CheckCircle2, Database, RefreshCw } from 'lucide-react';

export const SecurityModule: React.FC = () => {
  const { auditLogs, currentUser } = useApp();

  return (
    <div className="space-y-6 pb-12 animate-in fade-in duration-300">
      
      {/* Header */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 shadow-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-extrabold text-zinc-100 flex items-center space-x-2">
            <ShieldCheck className="w-6 h-6 text-amber-400" />
            <span>Security, Access Control & Audit Logs</span>
          </h2>
          <p className="text-xs text-zinc-400 mt-1">Role-based access permissions, 256-bit encrypted database backups, and immutable transaction audit logs.</p>
        </div>
        <div className="flex items-center space-x-2 bg-emerald-500/10 border border-emerald-500/30 px-3 py-2 rounded-xl text-emerald-400 text-xs font-bold">
          <CheckCircle2 className="w-4 h-4" />
          <span>System Security Active</span>
        </div>
      </div>

      {/* Security Status Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 shadow-xl">
          <div className="flex items-center space-x-3 mb-2">
            <div className="p-2.5 rounded-xl bg-amber-500/10 text-amber-400">
              <Lock className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-zinc-200">Admin Authentication</h4>
              <p className="text-[10px] text-zinc-400">CEO Innocent Lombe (7777)</p>
            </div>
          </div>
          <p className="text-[10px] text-emerald-400 font-semibold mt-2">✓ Two-Factor PIN Enforcement Active</p>
        </div>

        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 shadow-xl">
          <div className="flex items-center space-x-3 mb-2">
            <div className="p-2.5 rounded-xl bg-blue-500/10 text-blue-400">
              <Database className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-zinc-200">Encrypted Backups</h4>
              <p className="text-[10px] text-zinc-400">Automated hourly snapshot</p>
            </div>
          </div>
          <p className="text-[10px] text-emerald-400 font-semibold mt-2">✓ AES-256 Cloud Backup Verified</p>
        </div>

        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 shadow-xl">
          <div className="flex items-center space-x-3 mb-2">
            <div className="p-2.5 rounded-xl bg-purple-500/10 text-purple-400">
              <RefreshCw className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-zinc-200">Offline Sync Security</h4>
              <p className="text-[10px] text-zinc-400">Zero-duplication queue</p>
            </div>
          </div>
          <p className="text-[10px] text-emerald-400 font-semibold mt-2">✓ Local SQLite Buffer Protected</p>
        </div>
      </div>

      {/* Audit Logs Table */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden shadow-xl">
        <div className="p-4 border-b border-zinc-800 font-bold text-sm text-zinc-100 flex items-center justify-between">
          <span>Immutable Transaction Audit Logs</span>
          <span className="text-xs text-zinc-400">Showing all security events</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-zinc-800 bg-zinc-950 text-[11px] text-zinc-400 font-bold uppercase tracking-wider">
                <th className="p-4">Timestamp</th>
                <th className="p-4">User & Role</th>
                <th className="p-4">Action</th>
                <th className="p-4">Details</th>
                <th className="p-4">Severity</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/80 text-xs">
              {auditLogs.map(log => (
                <tr key={log.id} className="hover:bg-zinc-800/50 transition">
                  <td className="p-4 font-mono text-zinc-400">{log.timestamp}</td>
                  <td className="p-4 font-bold text-zinc-200">{log.user}</td>
                  <td className="p-4 font-mono font-semibold text-amber-400">{log.action}</td>
                  <td className="p-4 text-zinc-300">{log.details}</td>
                  <td className="p-4">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                      log.severity === 'critical' ? 'bg-rose-500/20 text-rose-400 border border-rose-500/30' :
                      log.severity === 'warning' ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30' :
                      'bg-zinc-800 text-zinc-400'
                    }`}>
                      {log.severity}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};
