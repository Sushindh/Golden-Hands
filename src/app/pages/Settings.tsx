import { useState } from "react";
import { motion } from "motion/react";
import { Settings as SettingsIcon, AlertTriangle, Network, Clock, Cpu, Zap, Save } from "lucide-react";

export function Settings() {
  const [riskThreshold, setRiskThreshold] = useState(75);
  const [subgraphHops, setSubgraphHops] = useState(2);
  const [timeWindow, setTimeWindow] = useState(10);
  const [qmlEnabled, setQmlEnabled] = useState(true);
  const [simulationIntensity, setSimulationIntensity] = useState(60);

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-2">
        <h1 className="text-4xl font-bold text-[#00d4ff]">Admin Settings</h1>
        <p className="text-gray-400 text-lg">Configure system parameters and detection rules</p>
      </motion.div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Risk Configuration */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="rounded-xl bg-[#0f172a] border border-[#00d4ff]/20 p-6 space-y-6"
        >
          <div className="flex items-center gap-3">
            <AlertTriangle className="w-6 h-6 text-[#ef4444]" />
            <h3 className="text-xl font-semibold text-white">Risk Configuration</h3>
          </div>

          {/* Risk Threshold */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <label className="text-sm text-gray-400">Risk Threshold</label>
              <span className="text-lg font-bold text-[#ef4444]">{riskThreshold}%</span>
            </div>

            <input
              type="range"
              min="0"
              max="100"
              value={riskThreshold}
              onChange={(e) => setRiskThreshold(Number(e.target.value))}
              className="w-full h-2 bg-[#1e293b] rounded-lg appearance-none cursor-pointer slider"
              style={{
                background: `linear-gradient(to right, #ef4444 0%, #ef4444 ${riskThreshold}%, #1e293b ${riskThreshold}%, #1e293b 100%)`,
              }}
            />

            <p className="text-xs text-gray-500">
              Transactions with risk scores above this threshold will be flagged for review
            </p>
          </div>

          {/* Time Window */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <label className="text-sm text-gray-400">Suspicious Activity Time Window</label>
              <span className="text-lg font-bold text-[#fbbf24]">{timeWindow} min</span>
            </div>

            <input
              type="range"
              min="1"
              max="60"
              value={timeWindow}
              onChange={(e) => setTimeWindow(Number(e.target.value))}
              className="w-full h-2 bg-[#1e293b] rounded-lg appearance-none cursor-pointer"
              style={{
                background: `linear-gradient(to right, #fbbf24 0%, #fbbf24 ${(timeWindow / 60) * 100}%, #1e293b ${(timeWindow / 60) * 100}%, #1e293b 100%)`,
              }}
            />

            <p className="text-xs text-gray-500">
              Maximum time window to identify rapid fund forwarding behavior
            </p>
          </div>

          {/* Presets */}
          <div className="pt-4 border-t border-[#00d4ff]/10">
            <p className="text-sm text-gray-400 mb-3">Quick Presets</p>
            <div className="grid grid-cols-3 gap-2">
              {[
                { label: "Conservative", threshold: 85, time: 15 },
                { label: "Balanced", threshold: 75, time: 10 },
                { label: "Aggressive", threshold: 60, time: 5 },
              ].map((preset) => (
                <button
                  key={preset.label}
                  onClick={() => {
                    setRiskThreshold(preset.threshold);
                    setTimeWindow(preset.time);
                  }}
                  className="px-3 py-2 rounded-lg bg-[#1e293b] text-sm text-gray-400 hover:text-[#00d4ff] hover:bg-[#00d4ff]/10 border border-transparent hover:border-[#00d4ff]/30 transition-all"
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Graph Configuration */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="rounded-xl bg-[#0f172a] border border-[#00d4ff]/20 p-6 space-y-6"
        >
          <div className="flex items-center gap-3">
            <Network className="w-6 h-6 text-[#00d4ff]" />
            <h3 className="text-xl font-semibold text-white">Graph Configuration</h3>
          </div>

          {/* Subgraph Hop Limit */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <label className="text-sm text-gray-400">Subgraph Hop Limit</label>
              <span className="text-lg font-bold text-[#00d4ff]">{subgraphHops} hops</span>
            </div>

            <input
              type="range"
              min="1"
              max="5"
              value={subgraphHops}
              onChange={(e) => setSubgraphHops(Number(e.target.value))}
              className="w-full h-2 bg-[#1e293b] rounded-lg appearance-none cursor-pointer"
              style={{
                background: `linear-gradient(to right, #00d4ff 0%, #00d4ff ${(subgraphHops / 5) * 100}%, #1e293b ${(subgraphHops / 5) * 100}%, #1e293b 100%)`,
              }}
            />

            <p className="text-xs text-gray-500">
              Number of hops to extract when analyzing suspicious node neighborhoods
            </p>
          </div>

          {/* Visual representation */}
          <div className="p-4 rounded-lg bg-[#1e293b] border border-[#00d4ff]/20">
            <div className="flex items-center justify-center gap-2 text-xs text-gray-400">
              <div className="w-8 h-8 rounded-full bg-[#ef4444] flex items-center justify-center text-white">S</div>
              {Array.from({ length: subgraphHops }).map((_, i) => (
                <div key={i} className="flex items-center gap-2">
                  <div className="w-6 border-t border-[#00d4ff]" />
                  <div className="w-6 h-6 rounded-full bg-[#00d4ff]/30 flex items-center justify-center text-white text-[10px]">
                    {i + 1}
                  </div>
                </div>
              ))}
            </div>
            <p className="text-center text-xs text-gray-500 mt-2">{subgraphHops}-hop neighborhood extraction</p>
          </div>
        </motion.div>

        {/* Model Configuration */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
          className="rounded-xl bg-[#0f172a] border border-[#8b5cf6]/20 p-6 space-y-6"
        >
          <div className="flex items-center gap-3">
            <Cpu className="w-6 h-6 text-[#8b5cf6]" />
            <h3 className="text-xl font-semibold text-white">Model Configuration</h3>
          </div>

          {/* QML Toggle */}
          <div className="flex items-center justify-between p-4 rounded-lg bg-[#1e293b] border border-[#8b5cf6]/20">
            <div>
              <div className="text-sm font-semibold text-white mb-1">Quantum ML Layer</div>
              <div className="text-xs text-gray-400">Enable quantum-enhanced feature encoding</div>
            </div>
            <button
              onClick={() => setQmlEnabled(!qmlEnabled)}
              className={`relative w-14 h-7 rounded-full transition-colors ${
                qmlEnabled ? "bg-[#8b5cf6]" : "bg-[#1e293b] border border-[#00d4ff]/20"
              }`}
            >
              <motion.div
                className="absolute top-1 left-1 w-5 h-5 rounded-full bg-white"
                animate={{ x: qmlEnabled ? 28 : 0 }}
                transition={{ type: "spring", stiffness: 500, damping: 30 }}
              />
            </button>
          </div>

          {qmlEnabled && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="space-y-3"
            >
              <div className="p-3 rounded-lg bg-[#8b5cf6]/10 border border-[#8b5cf6]/30">
                <div className="flex items-center gap-2 mb-2">
                  <Zap className="w-4 h-4 text-[#8b5cf6]" />
                  <span className="text-xs font-semibold text-[#8b5cf6]">QML Active</span>
                </div>
                <div className="text-xs text-gray-400 space-y-1">
                  <div>• Using 256 qubit quantum circuit</div>
                  <div>• 3 entanglement layers</div>
                  <div>• Amplitude encoding scheme</div>
                </div>
              </div>
            </motion.div>
          )}

          {/* Model Info */}
          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="p-3 rounded-lg bg-[#1e293b]">
              <div className="text-gray-400 mb-1">Model Version</div>
              <div className="text-white font-semibold">v2.4.1</div>
            </div>
            <div className="p-3 rounded-lg bg-[#1e293b]">
              <div className="text-gray-400 mb-1">Last Updated</div>
              <div className="text-white font-semibold">2h ago</div>
            </div>
          </div>
        </motion.div>

        {/* Simulation Configuration */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 }}
          className="rounded-xl bg-[#0f172a] border border-[#00d4ff]/20 p-6 space-y-6"
        >
          <div className="flex items-center gap-3">
            <Clock className="w-6 h-6 text-[#10b981]" />
            <h3 className="text-xl font-semibold text-white">Simulation Engine</h3>
          </div>

          {/* Simulation Intensity */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <label className="text-sm text-gray-400">Simulation Intensity</label>
              <span className="text-lg font-bold text-[#10b981]">{simulationIntensity}%</span>
            </div>

            <input
              type="range"
              min="0"
              max="100"
              value={simulationIntensity}
              onChange={(e) => setSimulationIntensity(Number(e.target.value))}
              className="w-full h-2 bg-[#1e293b] rounded-lg appearance-none cursor-pointer"
              style={{
                background: `linear-gradient(to right, #10b981 0%, #10b981 ${simulationIntensity}%, #1e293b ${simulationIntensity}%, #1e293b 100%)`,
              }}
            />

            <p className="text-xs text-gray-500">
              Controls the ratio of simulated mule behavior mixed with real transaction data
            </p>
          </div>

          {/* Simulation Stats */}
          <div className="grid grid-cols-2 gap-3">
            <div className="p-3 rounded-lg bg-[#10b981]/10 border border-[#10b981]/30">
              <div className="text-xs text-gray-400 mb-1">Simulated Events/Day</div>
              <div className="text-lg font-bold text-[#10b981]">{Math.round((simulationIntensity / 100) * 5000)}</div>
            </div>
            <div className="p-3 rounded-lg bg-[#10b981]/10 border border-[#10b981]/30">
              <div className="text-xs text-gray-400 mb-1">Real Events/Day</div>
              <div className="text-lg font-bold text-[#10b981]">{Math.round(5000 - (simulationIntensity / 100) * 5000)}</div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Action Buttons */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="flex gap-4 justify-end"
      >
        <button className="px-6 py-3 rounded-lg bg-[#1e293b] border border-[#00d4ff]/20 text-gray-400 hover:text-white hover:border-[#00d4ff]/50 transition-all">
          Reset to Defaults
        </button>
        <button className="px-6 py-3 rounded-lg bg-gradient-to-r from-[#00d4ff] to-[#00ffff] text-[#0a0e27] font-semibold hover:shadow-[0_0_30px_rgba(0,212,255,0.5)] transition-all flex items-center gap-2">
          <Save className="w-4 h-4" />
          Save Changes
        </button>
      </motion.div>

      {/* System Status */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
        className="rounded-xl bg-gradient-to-br from-[#0f172a] to-[#1e293b] border border-[#00d4ff]/20 p-6"
      >
        <h3 className="text-lg font-semibold text-white mb-4">System Status</h3>

        <div className="grid md:grid-cols-4 gap-4">
          {[
            { label: "Detection Engine", status: "Online", color: "#10b981" },
            { label: "Graph Database", status: "Online", color: "#10b981" },
            { label: "QML Service", status: qmlEnabled ? "Active" : "Disabled", color: qmlEnabled ? "#8b5cf6" : "#6b7280" },
            { label: "API Gateway", status: "Online", color: "#10b981" },
          ].map((service, index) => (
            <motion.div
              key={service.label}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.8 + index * 0.1 }}
              className="p-4 rounded-lg bg-[#0f172a] border border-[#00d4ff]/20"
            >
              <div className="flex items-center gap-2 mb-2">
                <motion.div
                  animate={{
                    scale: [1, 1.2, 1],
                    opacity: [1, 0.5, 1],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                  }}
                  className="w-2 h-2 rounded-full"
                  style={{ backgroundColor: service.color }}
                />
                <span className="text-xs" style={{ color: service.color }}>
                  {service.status}
                </span>
              </div>
              <div className="text-sm text-white font-semibold">{service.label}</div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
