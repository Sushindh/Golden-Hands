import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { AlertTriangle, ShieldOff, Eye, CheckCircle, Clock, TrendingUp } from "lucide-react";

interface Alert {
  id: string;
  timestamp: string;
  accountId: string;
  riskScore: number;
  amount: number;
  action: "pending" | "blocked" | "frozen" | "review";
  confidence: number;
  reason: string;
}

export function AlertManagement() {
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [selectedAlert, setSelectedAlert] = useState<Alert | null>(null);

  useEffect(() => {
    // Generate mock alerts
    const mockAlerts: Alert[] = [
      {
        id: "ALT-8932",
        timestamp: "2026-03-01 14:45:23",
        accountId: "ACC-7843",
        riskScore: 94,
        amount: 850000,
        action: "blocked",
        confidence: 96,
        reason: "Rapid fund forwarding detected",
      },
      {
        id: "ALT-8931",
        timestamp: "2026-03-01 14:32:15",
        accountId: "ACC-5621",
        riskScore: 87,
        amount: 620000,
        action: "frozen",
        confidence: 89,
        reason: "Cross-channel suspicious pattern",
      },
      {
        id: "ALT-8930",
        timestamp: "2026-03-01 14:18:42",
        accountId: "ACC-3492",
        riskScore: 76,
        amount: 420000,
        action: "review",
        confidence: 82,
        reason: "Multiple unrelated entity connections",
      },
      {
        id: "ALT-8929",
        timestamp: "2026-03-01 13:55:09",
        accountId: "ACC-9234",
        riskScore: 68,
        amount: 320000,
        action: "pending",
        confidence: 75,
        reason: "Unusual transaction velocity",
      },
      {
        id: "ALT-8928",
        timestamp: "2026-03-01 13:42:56",
        accountId: "ACC-1287",
        riskScore: 91,
        amount: 920000,
        action: "blocked",
        confidence: 94,
        reason: "Transit account behavior confirmed",
      },
    ];

    setAlerts(mockAlerts);
    setSelectedAlert(mockAlerts[0]);
  }, []);

  const getActionColor = (action: Alert["action"]) => {
    switch (action) {
      case "blocked":
        return { bg: "#ef4444", text: "#ef4444", border: "#ef4444" };
      case "frozen":
        return { bg: "#fbbf24", text: "#fbbf24", border: "#fbbf24" };
      case "review":
        return { bg: "#00d4ff", text: "#00d4ff", border: "#00d4ff" };
      default:
        return { bg: "#8b5cf6", text: "#8b5cf6", border: "#8b5cf6" };
    }
  };

  const getActionIcon = (action: Alert["action"]) => {
    switch (action) {
      case "blocked":
        return ShieldOff;
      case "frozen":
        return AlertTriangle;
      case "review":
        return Eye;
      default:
        return Clock;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-2">
        <h1 className="text-4xl font-bold text-[#00d4ff]">Alert & Action Management</h1>
        <p className="text-gray-400 text-lg">Real-world deployment with human-in-the-loop oversight</p>
      </motion.div>

      {/* Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="grid grid-cols-2 md:grid-cols-5 gap-4"
      >
        {[
          { label: "Total Alerts", value: "143", color: "#00d4ff", icon: AlertTriangle },
          { label: "Blocked", value: "23", color: "#ef4444", icon: ShieldOff },
          { label: "Frozen", value: "45", color: "#fbbf24", icon: Clock },
          { label: "Under Review", value: "58", color: "#8b5cf6", icon: Eye },
          { label: "Resolved", value: "17", color: "#10b981", icon: CheckCircle },
        ].map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 + index * 0.1 }}
            className="rounded-xl bg-[#0f172a] border border-[#00d4ff]/20 p-4"
          >
            <div className="flex items-center justify-between mb-2">
              <stat.icon className="w-5 h-5" style={{ color: stat.color }} />
              <span className="text-xs text-gray-400">{stat.label}</span>
            </div>
            <div className="text-2xl font-bold" style={{ color: stat.color }}>
              {stat.value}
            </div>
          </motion.div>
        ))}
      </motion.div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Alert Queue */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="lg:col-span-2 rounded-xl bg-[#0f172a] border border-[#00d4ff]/20 p-6 space-y-4"
        >
          <h3 className="text-lg font-semibold text-white">Alert Queue</h3>

          <div className="space-y-3">
            {alerts.map((alert, index) => {
              const ActionIcon = getActionIcon(alert.action);
              const colors = getActionColor(alert.action);

              return (
                <motion.div
                  key={alert.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 + index * 0.1 }}
                  onClick={() => setSelectedAlert(alert)}
                  className={`rounded-lg border p-4 cursor-pointer transition-all ${
                    selectedAlert?.id === alert.id
                      ? "border-[#00d4ff] bg-[#00d4ff]/5 shadow-[0_0_20px_rgba(0,212,255,0.2)]"
                      : "border-[#00d4ff]/20 hover:border-[#00d4ff]/50 bg-[#1e293b]/50"
                  }`}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div
                        className="w-10 h-10 rounded-lg flex items-center justify-center"
                        style={{
                          background: `${colors.bg}20`,
                          border: `1px solid ${colors.border}30`,
                        }}
                      >
                        <ActionIcon className="w-5 h-5" style={{ color: colors.text }} />
                      </div>
                      <div>
                        <div className="text-sm font-mono text-[#00d4ff]">{alert.id}</div>
                        <div className="text-xs text-gray-400">{alert.timestamp}</div>
                      </div>
                    </div>
                    <span
                      className="px-2 py-1 rounded text-xs border"
                      style={{
                        color: colors.text,
                        background: `${colors.bg}20`,
                        borderColor: `${colors.border}30`,
                      }}
                    >
                      {alert.action.toUpperCase()}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-3 text-sm">
                    <div>
                      <span className="text-gray-400">Account: </span>
                      <span className="text-white font-mono">{alert.accountId}</span>
                    </div>
                    <div>
                      <span className="text-gray-400">Amount: </span>
                      <span className="text-white font-semibold">₹{alert.amount.toLocaleString()}</span>
                    </div>
                    <div>
                      <span className="text-gray-400">Risk: </span>
                      <span
                        className="font-semibold"
                        style={{
                          color: alert.riskScore > 80 ? "#ef4444" : alert.riskScore > 60 ? "#fbbf24" : "#00d4ff",
                        }}
                      >
                        {alert.riskScore}%
                      </span>
                    </div>
                    <div>
                      <span className="text-gray-400">Confidence: </span>
                      <span className="text-white font-semibold">{alert.confidence}%</span>
                    </div>
                  </div>

                  <div className="mt-3 pt-3 border-t border-[#00d4ff]/10">
                    <p className="text-xs text-gray-400">{alert.reason}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Action Panel */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
          className="space-y-4"
        >
          {selectedAlert ? (
            <>
              <div className="rounded-xl bg-[#0f172a] border border-[#00d4ff]/20 p-6 space-y-4">
                <h3 className="text-lg font-semibold text-white">Alert Details</h3>

                <div className="space-y-3">
                  <div className="p-3 rounded-lg bg-[#1e293b]">
                    <div className="text-xs text-gray-400 mb-1">Alert ID</div>
                    <div className="text-sm font-mono text-[#00d4ff]">{selectedAlert.id}</div>
                  </div>

                  <div className="p-3 rounded-lg bg-[#1e293b]">
                    <div className="text-xs text-gray-400 mb-1">Account ID</div>
                    <div className="text-sm font-mono text-white">{selectedAlert.accountId}</div>
                  </div>

                  <div className="p-3 rounded-lg bg-[#1e293b]">
                    <div className="text-xs text-gray-400 mb-1">Timestamp</div>
                    <div className="text-sm text-white">{selectedAlert.timestamp}</div>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div className="p-3 rounded-lg bg-[#ef4444]/10 border border-[#ef4444]/30">
                      <div className="text-xs text-gray-400 mb-1">Risk Score</div>
                      <div className="text-lg font-bold text-[#ef4444]">{selectedAlert.riskScore}%</div>
                    </div>
                    <div className="p-3 rounded-lg bg-[#10b981]/10 border border-[#10b981]/30">
                      <div className="text-xs text-gray-400 mb-1">Confidence</div>
                      <div className="text-lg font-bold text-[#10b981]">{selectedAlert.confidence}%</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="rounded-xl bg-[#0f172a] border border-[#00d4ff]/20 p-6 space-y-3">
                <h3 className="text-lg font-semibold text-white mb-4">Take Action</h3>

                <button className="w-full px-4 py-3 rounded-lg bg-gradient-to-r from-[#ef4444] to-[#dc2626] text-white font-semibold hover:shadow-[0_0_20px_rgba(239,68,68,0.4)] transition-all flex items-center justify-center gap-2">
                  <ShieldOff className="w-4 h-4" />
                  Block Transaction
                </button>

                <button className="w-full px-4 py-3 rounded-lg bg-gradient-to-r from-[#fbbf24] to-[#f59e0b] text-[#0a0e27] font-semibold hover:shadow-[0_0_20px_rgba(251,191,36,0.4)] transition-all flex items-center justify-center gap-2">
                  <AlertTriangle className="w-4 h-4" />
                  Freeze Account
                </button>

                <button className="w-full px-4 py-3 rounded-lg bg-gradient-to-r from-[#00d4ff] to-[#00ffff] text-[#0a0e27] font-semibold hover:shadow-[0_0_20px_rgba(0,212,255,0.4)] transition-all flex items-center justify-center gap-2">
                  <Eye className="w-4 h-4" />
                  Send for Review
                </button>

                <div className="pt-3 border-t border-[#00d4ff]/10">
                  <button className="w-full px-4 py-2 rounded-lg bg-[#1e293b] text-gray-400 hover:text-white border border-[#00d4ff]/20 hover:border-[#00d4ff]/50 transition-all text-sm">
                    Manual Override
                  </button>
                </div>
              </div>

              {/* Human-in-the-loop Info */}
              <div className="rounded-xl bg-gradient-to-br from-[#8b5cf6]/20 to-[#8b5cf6]/5 border border-[#8b5cf6]/30 p-4">
                <div className="flex items-start gap-2">
                  <TrendingUp className="w-4 h-4 text-[#8b5cf6] mt-0.5 flex-shrink-0" />
                  <div className="text-xs text-gray-300">
                    <span className="font-semibold text-[#8b5cf6]">Human-in-the-Loop: </span>
                    All automated actions can be reviewed and overridden by compliance officers
                  </div>
                </div>
              </div>
            </>
          ) : (
            <div className="rounded-xl bg-[#0f172a] border border-[#00d4ff]/20 p-6">
              <p className="text-center text-gray-500 py-8">Select an alert to view details and take action</p>
            </div>
          )}
        </motion.div>
      </div>

      {/* Activity Log */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="rounded-xl bg-[#0f172a] border border-[#00d4ff]/20 p-6 space-y-4"
      >
        <h3 className="text-lg font-semibold text-white">Recent Actions</h3>

        <div className="grid md:grid-cols-3 gap-4">
          {[
            { action: "Transaction Blocked", count: 23, time: "Last hour", color: "#ef4444" },
            { action: "Accounts Frozen", count: 45, time: "Last 24h", color: "#fbbf24" },
            { action: "False Positives", count: 3, time: "Last week", color: "#10b981" },
          ].map((item, index) => (
            <motion.div
              key={item.action}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.7 + index * 0.1 }}
              className="p-4 rounded-lg bg-[#1e293b] border border-[#00d4ff]/20"
            >
              <div className="text-2xl font-bold mb-1" style={{ color: item.color }}>
                {item.count}
              </div>
              <div className="text-sm text-white">{item.action}</div>
              <div className="text-xs text-gray-400 mt-1">{item.time}</div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
