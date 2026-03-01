import { motion } from "motion/react";
import { Brain, Cpu, Zap, Activity, TrendingUp, Settings } from "lucide-react";

export function ModelOptimization() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-2">
        <h1 className="text-4xl font-bold text-[#00d4ff]">Model & Optimization</h1>
        <p className="text-gray-400 text-lg">GNN architecture and quantum-enhanced learning system</p>
      </motion.div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* GNN Architecture */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="rounded-xl bg-[#0f172a] border border-[#00d4ff]/20 p-6 space-y-4"
        >
          <div className="flex items-center gap-3">
            <Brain className="w-6 h-6 text-[#00d4ff]" />
            <h3 className="text-xl font-semibold text-white">GNN Architecture</h3>
          </div>

          <p className="text-sm text-gray-400">Temporal Graph Neural Network with GraphSAGE aggregation</p>

          <div className="space-y-3">
            {[
              { layer: "Input Layer", dim: "Node features (42D)", color: "#00d4ff" },
              { layer: "GraphSAGE Conv 1", dim: "128 hidden units", color: "#00ffff" },
              { layer: "Temporal Attention", dim: "Time-aware weights", color: "#8b5cf6" },
              { layer: "GraphSAGE Conv 2", dim: "64 hidden units", color: "#00ffff" },
              { layer: "Global Pooling", dim: "Graph-level features", color: "#fbbf24" },
              { layer: "Output Layer", dim: "3 classes (Safe/Watch/Mule)", color: "#10b981" },
            ].map((layer, index) => (
              <motion.div
                key={layer.layer}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + index * 0.1 }}
                className="relative"
              >
                <div className="rounded-lg border p-3" style={{ borderColor: `${layer.color}40` }}>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-white">{layer.layer}</span>
                    <span className="text-xs text-gray-400">{layer.dim}</span>
                  </div>
                </div>
                {index < 5 && (
                  <div className="flex justify-center">
                    <div className="w-0.5 h-2 bg-gradient-to-b" style={{ backgroundImage: `linear-gradient(${layer.color}, transparent)` }} />
                  </div>
                )}
              </motion.div>
            ))}
          </div>

          <div className="pt-4 border-t border-[#00d4ff]/10">
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div className="p-2 rounded bg-[#1e293b]">
                <div className="text-gray-400 text-xs">Parameters</div>
                <div className="text-white font-semibold">2.4M</div>
              </div>
              <div className="p-2 rounded bg-[#1e293b]">
                <div className="text-gray-400 text-xs">Training Time</div>
                <div className="text-white font-semibold">4.2 hrs</div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* QML Feature Encoding */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="rounded-xl bg-[#0f172a] border border-[#8b5cf6]/20 p-6 space-y-4"
        >
          <div className="flex items-center gap-3">
            <Cpu className="w-6 h-6 text-[#8b5cf6]" />
            <h3 className="text-xl font-semibold text-white">Quantum ML Encoding</h3>
          </div>

          <p className="text-sm text-gray-400">Classical features enhanced with quantum feature maps</p>

          {/* Flow Diagram */}
          <div className="space-y-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5 }}
              className="p-4 rounded-lg bg-gradient-to-br from-[#1e293b] to-[#0f172a] border border-[#00d4ff]/20"
            >
              <div className="text-sm font-semibold text-[#00d4ff] mb-2">Classical Features</div>
              <div className="text-xs text-gray-400 space-y-1">
                <div>• Transaction velocity</div>
                <div>• Holding time patterns</div>
                <div>• Network topology metrics</div>
                <div>• Channel diversity</div>
              </div>
            </motion.div>

            <div className="flex justify-center">
              <motion.div
                animate={{ y: [0, 5, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="text-[#8b5cf6]"
              >
                ↓
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.7 }}
              className="p-4 rounded-lg bg-gradient-to-br from-[#8b5cf6]/20 to-[#8b5cf6]/5 border border-[#8b5cf6]/30"
            >
              <div className="text-sm font-semibold text-[#8b5cf6] mb-2">Quantum Feature Map</div>
              <div className="text-xs text-gray-400 space-y-1">
                <div>• Amplitude encoding</div>
                <div>• Entanglement layers (3)</div>
                <div>• 256 qubit circuit</div>
                <div>• Measurement & sampling</div>
              </div>
            </motion.div>

            <div className="flex justify-center">
              <motion.div
                animate={{ y: [0, 5, 0] }}
                transition={{ duration: 1.5, repeat: Infinity, delay: 0.5 }}
                className="text-[#00ffff]"
              >
                ↓
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.9 }}
              className="p-4 rounded-lg bg-gradient-to-br from-[#00ffff]/20 to-[#00ffff]/5 border border-[#00ffff]/30"
            >
              <div className="text-sm font-semibold text-[#00ffff] mb-2">Enhanced Embeddings</div>
              <div className="text-xs text-gray-400 space-y-1">
                <div>• 512-dimensional vectors</div>
                <div>• Quantum-classical hybrid</div>
                <div>• Fed into GNN layers</div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* PFO Optimization Panel */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="rounded-xl bg-[#0f172a] border border-[#10b981]/20 p-6 space-y-6"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Settings className="w-6 h-6 text-[#10b981]" />
            <h3 className="text-xl font-semibold text-white">PFO Optimization</h3>
          </div>
          <div className="px-3 py-1.5 rounded-full bg-[#10b981]/20 text-[#10b981] text-sm border border-[#10b981]/30">
            Adaptive Learning Enabled
          </div>
        </div>

        <p className="text-sm text-gray-400">
          Particle Filter Optimization continuously tunes hyperparameters without offline retraining
        </p>

        <div className="grid md:grid-cols-3 gap-6">
          {[
            { label: "Learning Rate", value: 0.0023, min: 0.0001, max: 0.01, unit: "", icon: TrendingUp, color: "#00d4ff" },
            { label: "Risk Threshold", value: 72, min: 0, max: 100, unit: "%", icon: Zap, color: "#fbbf24" },
            { label: "Subgraph Size", value: 3, min: 1, max: 5, unit: " hops", icon: Activity, color: "#8b5cf6" },
          ].map((param, index) => (
            <motion.div
              key={param.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 + index * 0.1 }}
              className="rounded-lg bg-[#1e293b] border border-[#00d4ff]/20 p-4 space-y-3"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <param.icon className="w-4 h-4" style={{ color: param.color }} />
                  <span className="text-sm text-gray-400">{param.label}</span>
                </div>
                <span className="text-lg font-bold text-white">
                  {param.value}
                  {param.unit}
                </span>
              </div>

              <div className="relative">
                <div className="w-full h-2 bg-[#0a0e27] rounded-full overflow-hidden">
                  <motion.div
                    className="h-full rounded-full"
                    style={{ background: param.color }}
                    initial={{ width: 0 }}
                    animate={{ width: `${((param.value - param.min) / (param.max - param.min)) * 100}%` }}
                    transition={{ duration: 1, delay: 0.8 + index * 0.1 }}
                  />
                </div>
                <div className="flex justify-between mt-1 text-xs text-gray-500">
                  <span>
                    {param.min}
                    {param.unit}
                  </span>
                  <span>
                    {param.max}
                    {param.unit}
                  </span>
                </div>
              </div>

              <motion.div
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="text-xs text-center"
                style={{ color: param.color }}
              >
                Auto-tuning active
              </motion.div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Performance Metrics */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="grid md:grid-cols-4 gap-4"
      >
        {[
          { label: "Accuracy", value: "99.2%", change: "+0.3%", icon: Activity, color: "#10b981" },
          { label: "Precision", value: "98.7%", change: "+0.5%", icon: Zap, color: "#00d4ff" },
          { label: "Recall", value: "99.5%", change: "+0.2%", icon: TrendingUp, color: "#8b5cf6" },
          { label: "F1 Score", value: "99.1%", change: "+0.4%", icon: Brain, color: "#fbbf24" },
        ].map((metric, index) => (
          <motion.div
            key={metric.label}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.9 + index * 0.1 }}
            className="rounded-xl bg-[#0f172a] border border-[#00d4ff]/20 p-4 space-y-2"
          >
            <div className="flex items-center justify-between">
              <metric.icon className="w-5 h-5" style={{ color: metric.color }} />
              <span className="text-xs text-[#10b981]">{metric.change}</span>
            </div>
            <div className="text-2xl font-bold text-white">{metric.value}</div>
            <div className="text-sm text-gray-400">{metric.label}</div>
          </motion.div>
        ))}
      </motion.div>

      {/* Status Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="rounded-xl bg-gradient-to-r from-[#10b981]/20 to-[#00d4ff]/20 border border-[#10b981]/30 p-4"
      >
        <div className="flex items-center gap-3">
          <motion.div
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-3 h-3 rounded-full bg-[#10b981]"
          />
          <span className="text-sm text-white font-semibold">System Status: Adaptive learning enabled – no offline retraining required</span>
        </div>
      </motion.div>
    </div>
  );
}
