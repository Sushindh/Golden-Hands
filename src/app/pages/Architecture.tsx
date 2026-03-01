import { motion } from "motion/react";
import { Database, Zap, GitBranch, Network, Cpu, Shield, Info } from "lucide-react";

export function Architecture() {
  const stages = [
    {
      title: "Data Aggregation",
      icon: Database,
      color: "#00d4ff",
      description: "Multi-channel ingestion",
      details: ["App Transactions", "Web Banking", "ATM Withdrawals", "UPI Payments"],
    },
    {
      title: "Hybrid Simulation",
      icon: Zap,
      color: "#00ffff",
      description: "Real + Simulated Data",
      details: ["Real transaction data", "Simulated mule behavior", "UPI → Wallet → ATM < 10min"],
    },
    {
      title: "Feature Engineering",
      icon: GitBranch,
      color: "#8b5cf6",
      description: "Behavioral patterns",
      details: ["Time delta analysis", "Geo-distance vs time", "Device/IP reuse", "Transaction velocity"],
    },
    {
      title: "Dynamic Entity Graph",
      icon: Network,
      color: "#fbbf24",
      description: "Live graph updates",
      details: ["Users & Accounts", "Wallets & Devices", "ATMs & Locations", "Dynamic edges"],
    },
    {
      title: "QML + GNN Core",
      icon: Cpu,
      color: "#8b5cf6",
      description: "Quantum-enhanced ML",
      details: ["Quantum feature maps", "Graph embeddings", "Temporal patterns", "Node classification"],
    },
    {
      title: "Risk Scoring",
      icon: Shield,
      color: "#ef4444",
      description: "Block & Alert",
      details: ["Risk calculation", "Threshold check", "Auto-blocking", "Alert generation"],
    },
  ];

  return (
    <div className="space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-2"
      >
        <h1 className="text-4xl font-bold text-[#00d4ff]">Pipeline Architecture</h1>
        <p className="text-gray-400 text-lg">End-to-end workflow for real-time money mule detection</p>
      </motion.div>

      {/* Pipeline Visualization */}
      <div className="relative">
        {/* Connecting Line */}
        <div className="absolute top-20 left-0 right-0 h-1 bg-gradient-to-r from-[#00d4ff] via-[#8b5cf6] to-[#ef4444] opacity-20 hidden lg:block" />

        <div className="grid lg:grid-cols-6 gap-6">
          {stages.map((stage, index) => (
            <motion.div
              key={stage.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.15 }}
              className="relative group"
            >
              {/* Stage Card */}
              <div className="relative rounded-xl bg-[#0f172a] border border-[#00d4ff]/20 p-4 hover:border-[#00d4ff]/50 transition-all cursor-pointer">
                {/* Icon */}
                <motion.div
                  className="w-16 h-16 rounded-xl mx-auto mb-3 flex items-center justify-center relative z-10"
                  style={{
                    background: `linear-gradient(135deg, ${stage.color}30, ${stage.color}10)`,
                    border: `2px solid ${stage.color}50`,
                  }}
                  whileHover={{ scale: 1.1 }}
                >
                  <stage.icon className="w-8 h-8" style={{ color: stage.color }} />
                </motion.div>

                {/* Content */}
                <div className="text-center space-y-2">
                  <h3 className="font-semibold text-white text-sm">{stage.title}</h3>
                  <p className="text-xs text-gray-400">{stage.description}</p>

                  {/* Stage Number */}
                  <div className="absolute top-2 right-2 w-6 h-6 rounded-full bg-[#1e293b] border border-[#00d4ff]/30 flex items-center justify-center text-xs text-[#00d4ff]">
                    {index + 1}
                  </div>
                </div>

                {/* Tooltip */}
                <div className="absolute top-full mt-2 left-0 right-0 opacity-0 group-hover:opacity-100 transition-opacity z-20 pointer-events-none">
                  <div className="bg-[#1e293b] border border-[#00d4ff]/30 rounded-lg p-3 shadow-xl">
                    <div className="flex items-start gap-2 mb-2">
                      <Info className="w-4 h-4 text-[#00d4ff] flex-shrink-0 mt-0.5" />
                      <p className="text-xs text-[#00d4ff] font-semibold">{stage.title}</p>
                    </div>
                    <ul className="space-y-1">
                      {stage.details.map((detail, i) => (
                        <li key={i} className="text-xs text-gray-300 flex items-start gap-1.5">
                          <span className="text-[#00d4ff] mt-0.5">•</span>
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Arrow */}
              {index < stages.length - 1 && (
                <motion.div
                  animate={{
                    x: [0, 5, 0],
                    opacity: [0.3, 1, 0.3],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="hidden lg:flex absolute top-20 -right-3 z-10 items-center justify-center"
                >
                  <div className="w-6 h-6 border-t-2 border-r-2 border-[#00d4ff] transform rotate-45" />
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>
      </div>

      {/* Detailed Sections */}
      <div className="grid md:grid-cols-2 gap-6 mt-12">
        {/* Graph Visualization Example */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 1 }}
          className="rounded-xl bg-[#0f172a] border border-[#00d4ff]/20 p-6 space-y-4"
        >
          <div className="flex items-center gap-3">
            <Network className="w-6 h-6 text-[#00d4ff]" />
            <h3 className="text-xl font-semibold text-white">Dynamic Entity Graph</h3>
          </div>
          <p className="text-gray-400 text-sm">
            Real-time graph construction with nodes representing entities and edges showing relationships
          </p>

          {/* Mini Graph Preview */}
          <div className="relative h-48 bg-[#0a0e27] rounded-lg overflow-hidden">
            <svg className="w-full h-full">
              {/* Edges */}
              <motion.line
                x1="20%"
                y1="50%"
                x2="50%"
                y2="30%"
                stroke="#00d4ff"
                strokeWidth="2"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1, delay: 1.2 }}
              />
              <motion.line
                x1="50%"
                y1="30%"
                x2="80%"
                y2="50%"
                stroke="#fbbf24"
                strokeWidth="2"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1, delay: 1.4 }}
              />
              <motion.line
                x1="50%"
                y1="30%"
                x2="50%"
                y2="70%"
                stroke="#8b5cf6"
                strokeWidth="2"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1, delay: 1.6 }}
              />

              {/* Nodes */}
              <motion.circle
                cx="20%"
                cy="50%"
                r="12"
                fill="#10b981"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 1.2 }}
              />
              <motion.circle
                cx="50%"
                cy="30%"
                r="12"
                fill="#fbbf24"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 1.4 }}
              />
              <motion.circle
                cx="80%"
                cy="50%"
                r="12"
                fill="#10b981"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 1.6 }}
              />
              <motion.circle
                cx="50%"
                cy="70%"
                r="12"
                fill="#ef4444"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 1.8 }}
              />
            </svg>
          </div>

          <div className="flex gap-4 text-xs">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-[#10b981]" />
              <span className="text-gray-400">Safe</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-[#fbbf24]" />
              <span className="text-gray-400">Watch</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-[#ef4444]" />
              <span className="text-gray-400">Mule</span>
            </div>
          </div>
        </motion.div>

        {/* Quantum ML Info */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 1.2 }}
          className="rounded-xl bg-[#0f172a] border border-[#8b5cf6]/20 p-6 space-y-4"
        >
          <div className="flex items-center gap-3">
            <Cpu className="w-6 h-6 text-[#8b5cf6]" />
            <h3 className="text-xl font-semibold text-white">Quantum-Enhanced Learning</h3>
          </div>
          <p className="text-gray-400 text-sm">
            Leveraging quantum feature encoding for superior pattern recognition in financial networks
          </p>

          <div className="space-y-3">
            {[
              { label: "Classical Features", value: "42 dimensions" },
              { label: "Quantum Encoding", value: "256 qubits" },
              { label: "GNN Layers", value: "4 layers" },
              { label: "Training Mode", value: "Adaptive (No retraining)" },
            ].map((item, index) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.4 + index * 0.1 }}
                className="flex justify-between items-center p-3 rounded-lg bg-[#1e293b]/50"
              >
                <span className="text-sm text-gray-300">{item.label}</span>
                <span className="text-sm font-semibold text-[#8b5cf6]">{item.value}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
