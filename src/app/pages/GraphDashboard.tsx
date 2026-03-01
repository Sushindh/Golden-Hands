import { useState } from "react";
import { motion } from "motion/react";
import { Play, Pause, RotateCcw } from "lucide-react";

interface Node {
  id: string;
  x: number;
  y: number;
  type: "safe" | "watch" | "mule";
  role: "source" | "transit" | "sink" | "normal";
  fanIn: number;
  fanOut: number;
  holdingTime: string;
  riskScore: number;
}

interface Edge {
  from: string;
  to: string;
  amount: number;
  velocity: number;
}

export function GraphDashboard() {
  const [selectedNode, setSelectedNode] = useState<Node | null>(null);
  const [showDeviceLinks, setShowDeviceLinks] = useState(true);
  const [showATMHops, setShowATMHops] = useState(true);
  const [showIPSharing, setShowIPSharing] = useState(false);
  const [timeWindow, setTimeWindow] = useState<"1h" | "24h" | "7d">("24h");
  const [isAnimating, setIsAnimating] = useState(true);

  // Mock graph data
  const nodes: Node[] = [
    { id: "N1", x: 150, y: 200, type: "safe", role: "source", fanIn: 2, fanOut: 5, holdingTime: "12h", riskScore: 15 },
    { id: "N2", x: 300, y: 150, type: "watch", role: "transit", fanIn: 5, fanOut: 8, holdingTime: "2min", riskScore: 68 },
    { id: "N3", x: 450, y: 200, type: "mule", role: "transit", fanIn: 12, fanOut: 15, holdingTime: "45sec", riskScore: 92 },
    { id: "N4", x: 600, y: 150, type: "safe", role: "sink", fanIn: 8, fanOut: 1, holdingTime: "24h+", riskScore: 8 },
    { id: "N5", x: 300, y: 300, type: "safe", role: "normal", fanIn: 3, fanOut: 3, holdingTime: "8h", riskScore: 22 },
    { id: "N6", x: 450, y: 320, type: "watch", role: "transit", fanIn: 6, fanOut: 7, holdingTime: "5min", riskScore: 55 },
    { id: "N7", x: 150, y: 350, type: "safe", role: "normal", fanIn: 1, fanOut: 2, holdingTime: "6h", riskScore: 12 },
  ];

  const edges: Edge[] = [
    { from: "N1", to: "N2", amount: 50000, velocity: 8 },
    { from: "N2", to: "N3", amount: 120000, velocity: 12 },
    { from: "N3", to: "N4", amount: 110000, velocity: 15 },
    { from: "N1", to: "N5", amount: 30000, velocity: 5 },
    { from: "N5", to: "N6", amount: 28000, velocity: 6 },
    { from: "N6", to: "N3", amount: 25000, velocity: 10 },
    { from: "N7", to: "N5", amount: 15000, velocity: 3 },
  ];

  const getNodeColor = (type: Node["type"]) => {
    switch (type) {
      case "mule":
        return "#ef4444";
      case "watch":
        return "#fbbf24";
      default:
        return "#10b981";
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-2">
        <h1 className="text-4xl font-bold text-[#00d4ff]">Graph Intelligence Dashboard</h1>
        <p className="text-gray-400 text-lg">Interactive network visualization and analysis</p>
      </motion.div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Main Graph Visualization */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="lg:col-span-2 rounded-xl bg-[#0f172a] border border-[#00d4ff]/20 p-6 space-y-4"
        >
          {/* Controls */}
          <div className="flex flex-wrap gap-3 items-center justify-between pb-4 border-b border-[#00d4ff]/10">
            <div className="flex gap-2">
              <button
                onClick={() => setIsAnimating(!isAnimating)}
                className="p-2 rounded-lg bg-[#1e293b] border border-[#00d4ff]/30 text-[#00d4ff] hover:bg-[#00d4ff]/10 transition-all"
              >
                {isAnimating ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              </button>
              <button className="p-2 rounded-lg bg-[#1e293b] border border-[#00d4ff]/30 text-[#00d4ff] hover:bg-[#00d4ff]/10 transition-all">
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>

            <div className="flex gap-2">
              {(["1h", "24h", "7d"] as const).map((tw) => (
                <button
                  key={tw}
                  onClick={() => setTimeWindow(tw)}
                  className={`px-3 py-1.5 rounded-lg text-sm transition-all ${
                    timeWindow === tw
                      ? "bg-[#00d4ff] text-[#0a0e27] font-semibold"
                      : "bg-[#1e293b] text-gray-400 hover:text-[#00d4ff]"
                  }`}
                >
                  {tw}
                </button>
              ))}
            </div>
          </div>

          {/* Graph Canvas */}
          <div className="relative h-[500px] bg-[#0a0e27] rounded-lg overflow-hidden border border-[#00d4ff]/10">
            <svg className="w-full h-full">
              {/* Draw Edges */}
              {edges.map((edge, i) => {
                const fromNode = nodes.find((n) => n.id === edge.from);
                const toNode = nodes.find((n) => n.id === edge.to);
                if (!fromNode || !toNode) return null;

                return (
                  <g key={i}>
                    <motion.line
                      x1={fromNode.x}
                      y1={fromNode.y}
                      x2={toNode.x}
                      y2={toNode.y}
                      stroke="#00d4ff"
                      strokeWidth={Math.max(1, edge.amount / 30000)}
                      opacity={0.3}
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 1, delay: i * 0.1 }}
                    />
                    {isAnimating && (
                      <motion.circle
                        r="4"
                        fill="#00d4ff"
                        animate={{
                          x: [fromNode.x, toNode.x],
                          y: [fromNode.y, toNode.y],
                        }}
                        transition={{
                          duration: 2 / edge.velocity,
                          repeat: Infinity,
                          ease: "linear",
                        }}
                      />
                    )}
                  </g>
                );
              })}

              {/* Draw Nodes */}
              {nodes.map((node, i) => (
                <g key={node.id}>
                  <motion.circle
                    cx={node.x}
                    cy={node.y}
                    r={node.type === "mule" ? 20 : 15}
                    fill={getNodeColor(node.type)}
                    stroke={selectedNode?.id === node.id ? "#00ffff" : "transparent"}
                    strokeWidth={3}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.5 + i * 0.1 }}
                    onClick={() => setSelectedNode(node)}
                    className="cursor-pointer hover:opacity-80 transition-opacity"
                  />
                  {node.type === "mule" && (
                    <motion.circle
                      cx={node.x}
                      cy={node.y}
                      r={25}
                      fill="none"
                      stroke="#ef4444"
                      strokeWidth={2}
                      opacity={0.5}
                      animate={{
                        scale: [1, 1.2, 1],
                        opacity: [0.5, 0.2, 0.5],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                    />
                  )}
                  <text
                    x={node.x}
                    y={node.y - 25}
                    textAnchor="middle"
                    fill="#fff"
                    fontSize="12"
                    className="pointer-events-none"
                  >
                    {node.id}
                  </text>
                </g>
              ))}
            </svg>

            {/* Legend */}
            <div className="absolute bottom-4 left-4 bg-[#0f172a]/90 backdrop-blur-sm border border-[#00d4ff]/20 rounded-lg p-3 space-y-2">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-[#10b981]" />
                <span className="text-xs text-gray-300">Safe</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-[#fbbf24]" />
                <span className="text-xs text-gray-300">Watch</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-[#ef4444]" />
                <span className="text-xs text-gray-300">Mule (Pulsing)</span>
              </div>
            </div>
          </div>

          {/* Toggles */}
          <div className="flex flex-wrap gap-3">
            {[
              { label: "Device Links", state: showDeviceLinks, setter: setShowDeviceLinks },
              { label: "ATM Hops", state: showATMHops, setter: setShowATMHops },
              { label: "IP Sharing", state: showIPSharing, setter: setShowIPSharing },
            ].map((toggle) => (
              <button
                key={toggle.label}
                onClick={() => toggle.setter(!toggle.state)}
                className={`px-4 py-2 rounded-lg text-sm transition-all ${
                  toggle.state
                    ? "bg-[#00d4ff]/20 text-[#00d4ff] border border-[#00d4ff]/30"
                    : "bg-[#1e293b] text-gray-400 border border-transparent hover:border-[#00d4ff]/20"
                }`}
              >
                {toggle.label}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Node Details Panel */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="space-y-4"
        >
          <div className="rounded-xl bg-[#0f172a] border border-[#00d4ff]/20 p-6 space-y-4">
            <h3 className="text-lg font-semibold text-white">Node Profile</h3>

            {selectedNode ? (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-400">Node ID</span>
                  <span className="text-sm font-mono text-[#00d4ff]">{selectedNode.id}</span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-400">Role</span>
                  <span
                    className="text-sm font-semibold px-2 py-1 rounded"
                    style={{
                      color: getNodeColor(selectedNode.type),
                      background: `${getNodeColor(selectedNode.type)}20`,
                    }}
                  >
                    {selectedNode.role.toUpperCase()}
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-400">Holding Time</span>
                  <span className="text-sm text-white">{selectedNode.holdingTime}</span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-400">Fan-In</span>
                  <span className="text-sm text-white">{selectedNode.fanIn}</span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-400">Fan-Out</span>
                  <span className="text-sm text-white">{selectedNode.fanOut}</span>
                </div>

                <div className="pt-4 border-t border-[#00d4ff]/10">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-400">Risk Score</span>
                    <span
                      className="text-sm font-bold"
                      style={{
                        color:
                          selectedNode.riskScore > 70 ? "#ef4444" : selectedNode.riskScore > 40 ? "#fbbf24" : "#10b981",
                      }}
                    >
                      {selectedNode.riskScore}%
                    </span>
                  </div>
                  <div className="w-full h-2 bg-[#1e293b] rounded-full overflow-hidden">
                    <motion.div
                      className="h-full rounded-full"
                      style={{
                        background:
                          selectedNode.riskScore > 70
                            ? "#ef4444"
                            : selectedNode.riskScore > 40
                              ? "#fbbf24"
                              : "#10b981",
                      }}
                      initial={{ width: 0 }}
                      animate={{ width: `${selectedNode.riskScore}%` }}
                      transition={{ duration: 0.5 }}
                    />
                  </div>
                </div>

                {selectedNode.type === "mule" && (
                  <div className="mt-4 p-3 rounded-lg bg-[#ef4444]/10 border border-[#ef4444]/30">
                    <div className="text-xs font-semibold text-[#ef4444] mb-1">⚠ Transit Behavior Detected</div>
                    <div className="text-xs text-gray-400">High velocity fund forwarding pattern identified</div>
                  </div>
                )}
              </div>
            ) : (
              <div className="text-center py-8 text-gray-500">
                <p className="text-sm">Click on a node to view details</p>
              </div>
            )}
          </div>

          {/* Stats */}
          <div className="rounded-xl bg-[#0f172a] border border-[#00d4ff]/20 p-6 space-y-3">
            <h3 className="text-lg font-semibold text-white mb-4">Network Stats</h3>
            {[
              { label: "Total Nodes", value: nodes.length },
              { label: "Total Edges", value: edges.length },
              { label: "Mule Nodes", value: nodes.filter((n) => n.type === "mule").length },
              { label: "Watch Nodes", value: nodes.filter((n) => n.type === "watch").length },
            ].map((stat) => (
              <div key={stat.label} className="flex justify-between items-center p-2 rounded bg-[#1e293b]/50">
                <span className="text-sm text-gray-400">{stat.label}</span>
                <span className="text-sm font-semibold text-[#00d4ff]">{stat.value}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
