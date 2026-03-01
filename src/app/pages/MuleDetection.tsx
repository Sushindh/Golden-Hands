import { motion } from "motion/react";
import { AlertTriangle, Clock, Network, TrendingUp } from "lucide-react";

export function MuleDetection() {
  const flaggedAccount = {
    id: "ACC-7843",
    riskScore: 94,
    detectedAt: "2026-03-01 14:32:15",
    totalAmount: 2450000,
    transactionCount: 47,
  };

  const explanations = [
    {
      icon: Clock,
      title: "Forwarded funds within 2 minutes",
      description: "Received ₹850,000 and forwarded ₹820,000 in under 2 minutes across 3 transactions",
      severity: "high",
    },
    {
      icon: Network,
      title: "Connected unrelated entities",
      description: "Links 12 accounts with no prior relationship or shared attributes",
      severity: "high",
    },
    {
      icon: TrendingUp,
      title: "Multiple channel hops detected",
      description: "UPI → Wallet → ATM withdrawal pattern in rapid succession",
      severity: "medium",
    },
  ];

  const timeline = [
    { time: "14:28:12", event: "UPI received", amount: 450000, from: "ACC-2341", channel: "UPI" },
    { time: "14:28:45", event: "Transfer to wallet", amount: 445000, to: "WAL-9823", channel: "Wallet" },
    { time: "14:29:30", event: "Wallet to account", amount: 440000, to: "ACC-5672", channel: "App" },
    { time: "14:30:15", event: "ATM withdrawal", amount: 50000, to: "ATM-1234", channel: "ATM" },
    { time: "14:31:02", event: "UPI transfer", amount: 380000, to: "ACC-8901", channel: "UPI" },
  ];

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "high":
        return "#ef4444";
      case "medium":
        return "#fbbf24";
      default:
        return "#00d4ff";
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-2">
        <h1 className="text-4xl font-bold text-[#00d4ff]">Mule Detection & Explainability</h1>
        <p className="text-gray-400 text-lg">Detailed analysis of flagged accounts with explanations</p>
      </motion.div>

      {/* Alert Badge */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.1 }}
        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#ef4444]/20 text-[#ef4444] border border-[#ef4444]/30"
      >
        <AlertTriangle className="w-5 h-5" />
        <span className="font-semibold">Transit Behavior Detected</span>
      </motion.div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Risk Score Gauge */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="rounded-xl bg-[#0f172a] border border-[#ef4444]/20 p-6 space-y-4"
        >
          <h3 className="text-lg font-semibold text-white">Risk Assessment</h3>

          {/* Circular Gauge */}
          <div className="relative w-48 h-48 mx-auto">
            <svg className="w-full h-full transform -rotate-90">
              <circle
                cx="96"
                cy="96"
                r="80"
                fill="none"
                stroke="#1e293b"
                strokeWidth="12"
              />
              <motion.circle
                cx="96"
                cy="96"
                r="80"
                fill="none"
                stroke="#ef4444"
                strokeWidth="12"
                strokeDasharray={502}
                strokeDashoffset={502 - (502 * flaggedAccount.riskScore) / 100}
                initial={{ strokeDashoffset: 502 }}
                animate={{ strokeDashoffset: 502 - (502 * flaggedAccount.riskScore) / 100 }}
                transition={{ duration: 1.5, ease: "easeOut" }}
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 }}
                className="text-5xl font-bold text-[#ef4444]"
              >
                {flaggedAccount.riskScore}
              </motion.div>
              <div className="text-sm text-gray-400">Risk Score</div>
            </div>
          </div>

          <div className="space-y-3 pt-4 border-t border-[#ef4444]/10">
            <div className="flex justify-between">
              <span className="text-sm text-gray-400">Account ID</span>
              <span className="text-sm font-mono text-[#00d4ff]">{flaggedAccount.id}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-gray-400">Detected At</span>
              <span className="text-sm text-white">{flaggedAccount.detectedAt}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-gray-400">Total Amount</span>
              <span className="text-sm text-white font-semibold">₹{flaggedAccount.totalAmount.toLocaleString()}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-gray-400">Transactions</span>
              <span className="text-sm text-white">{flaggedAccount.transactionCount}</span>
            </div>
          </div>
        </motion.div>

        {/* Explanation Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="lg:col-span-2 space-y-4"
        >
          <h3 className="text-lg font-semibold text-white">Why This Account Was Flagged</h3>

          {explanations.map((exp, index) => (
            <motion.div
              key={exp.title}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 + index * 0.1 }}
              className="rounded-xl bg-[#0f172a] border p-4"
              style={{
                borderColor: `${getSeverityColor(exp.severity)}40`,
              }}
            >
              <div className="flex gap-4">
                <div
                  className="w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0"
                  style={{
                    background: `${getSeverityColor(exp.severity)}20`,
                    border: `1px solid ${getSeverityColor(exp.severity)}30`,
                  }}
                >
                  <exp.icon className="w-6 h-6" style={{ color: getSeverityColor(exp.severity) }} />
                </div>
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-2">
                    <h4 className="font-semibold text-white">{exp.title}</h4>
                    <span
                      className="text-xs px-2 py-1 rounded"
                      style={{
                        color: getSeverityColor(exp.severity),
                        background: `${getSeverityColor(exp.severity)}20`,
                      }}
                    >
                      {exp.severity.toUpperCase()}
                    </span>
                  </div>
                  <p className="text-sm text-gray-400">{exp.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Timeline View */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
        className="rounded-xl bg-[#0f172a] border border-[#00d4ff]/20 p-6 space-y-4"
      >
        <h3 className="text-lg font-semibold text-white">Transaction Timeline</h3>

        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-[#00d4ff]/30" />

          <div className="space-y-4">
            {timeline.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.8 + index * 0.1 }}
                className="relative flex gap-4 items-start"
              >
                {/* Timeline Dot */}
                <div className="relative z-10 w-16 flex-shrink-0">
                  <div className="w-4 h-4 rounded-full bg-[#00d4ff] border-4 border-[#0f172a] ml-6" />
                </div>

                {/* Event Card */}
                <div className="flex-1 rounded-lg bg-[#1e293b] border border-[#00d4ff]/20 p-4">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <div className="text-sm font-semibold text-white">{item.event}</div>
                      <div className="text-xs text-gray-400 mt-1">{item.time}</div>
                    </div>
                    <span className="text-xs px-2 py-1 rounded bg-[#00d4ff]/20 text-[#00d4ff]">{item.channel}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    {item.from && (
                      <span className="text-gray-400">
                        From: <span className="text-white font-mono">{item.from}</span>
                      </span>
                    )}
                    {item.to && (
                      <span className="text-gray-400">
                        To: <span className="text-white font-mono">{item.to}</span>
                      </span>
                    )}
                    <span className="text-[#00d4ff] font-semibold">₹{item.amount.toLocaleString()}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Graph Highlight Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2 }}
        className="rounded-xl bg-[#0f172a] border border-[#fbbf24]/20 p-6 space-y-4"
      >
        <h3 className="text-lg font-semibold text-white">Subgraph Analysis</h3>
        <p className="text-sm text-gray-400">
          The flagged account sits at the center of a 2-hop subgraph showing classic transit behavior pattern
        </p>

        <div className="grid grid-cols-3 gap-4">
          <div className="p-4 rounded-lg bg-[#1e293b] border border-[#00d4ff]/20 text-center">
            <div className="text-2xl font-bold text-[#00d4ff] mb-1">12</div>
            <div className="text-xs text-gray-400">Connected Accounts</div>
          </div>
          <div className="p-4 rounded-lg bg-[#1e293b] border border-[#fbbf24]/20 text-center">
            <div className="text-2xl font-bold text-[#fbbf24] mb-1">2.3 min</div>
            <div className="text-xs text-gray-400">Avg Holding Time</div>
          </div>
          <div className="p-4 rounded-lg bg-[#1e293b] border border-[#ef4444]/20 text-center">
            <div className="text-2xl font-bold text-[#ef4444] mb-1">95%</div>
            <div className="text-xs text-gray-400">Funds Forwarded</div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
