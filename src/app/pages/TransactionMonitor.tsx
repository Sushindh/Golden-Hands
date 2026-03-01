import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Filter, Search } from "lucide-react";

interface Transaction {
  id: string;
  time: string;
  from: string;
  to: string;
  channel: string;
  amount: number;
  status: "normal" | "flagged" | "blocked";
  risk: number;
}

export function TransactionMonitor() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [filter, setFilter] = useState<string>("all");
  const [search, setSearch] = useState("");

  // Simulate real-time transaction streaming
  useEffect(() => {
    const channels = ["App", "Web", "UPI", "ATM", "Wallet"];
    const statuses: Transaction["status"][] = ["normal", "normal", "normal", "flagged", "blocked"];

    const generateTransaction = (): Transaction => {
      const status = statuses[Math.floor(Math.random() * statuses.length)];
      return {
        id: `TXN-${Math.random().toString(36).substr(2, 9).toUpperCase()}`,
        time: new Date().toLocaleTimeString(),
        from: `ACC-${Math.floor(Math.random() * 9000) + 1000}`,
        to: `ACC-${Math.floor(Math.random() * 9000) + 1000}`,
        channel: channels[Math.floor(Math.random() * channels.length)],
        amount: Math.floor(Math.random() * 50000) + 1000,
        status,
        risk: status === "blocked" ? Math.random() * 20 + 80 : status === "flagged" ? Math.random() * 30 + 50 : Math.random() * 40,
      };
    };

    // Initialize with some transactions
    const initial = Array.from({ length: 15 }, generateTransaction);
    setTransactions(initial);

    // Add new transactions periodically
    const interval = setInterval(() => {
      setTransactions((prev) => [generateTransaction(), ...prev.slice(0, 19)]);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const filteredTransactions = transactions.filter((tx) => {
    if (filter !== "all" && tx.channel !== filter) return false;
    if (search && !tx.id.toLowerCase().includes(search.toLowerCase()) && !tx.from.includes(search) && !tx.to.includes(search))
      return false;
    return true;
  });

  const getStatusColor = (status: Transaction["status"]) => {
    switch (status) {
      case "blocked":
        return "text-[#ef4444] bg-[#ef4444]/20 border-[#ef4444]/30";
      case "flagged":
        return "text-[#fbbf24] bg-[#fbbf24]/20 border-[#fbbf24]/30";
      default:
        return "text-[#10b981] bg-[#10b981]/20 border-[#10b981]/30";
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-2">
        <h1 className="text-4xl font-bold text-[#00d4ff]">Live Transaction Monitor</h1>
        <p className="text-gray-400 text-lg">Real-time streaming transaction analysis</p>
      </motion.div>

      {/* Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="grid grid-cols-2 md:grid-cols-4 gap-4"
      >
        {[
          { label: "Total Today", value: "47,234", color: "#00d4ff" },
          { label: "Flagged", value: "142", color: "#fbbf24" },
          { label: "Blocked", value: "23", color: "#ef4444" },
          { label: "Processing", value: "5.2/sec", color: "#10b981" },
        ].map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 + index * 0.1 }}
            className="rounded-xl bg-[#0f172a] border border-[#00d4ff]/20 p-4"
          >
            <div className="text-2xl font-bold mb-1" style={{ color: stat.color }}>
              {stat.value}
            </div>
            <div className="text-sm text-gray-400">{stat.label}</div>
          </motion.div>
        ))}
      </motion.div>

      {/* Filters */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="flex flex-wrap gap-4 items-center"
      >
        <div className="flex items-center gap-2">
          <Filter className="w-5 h-5 text-gray-400" />
          <span className="text-sm text-gray-400">Channel:</span>
          {["all", "App", "Web", "UPI", "ATM", "Wallet"].map((ch) => (
            <button
              key={ch}
              onClick={() => setFilter(ch)}
              className={`px-3 py-1.5 rounded-lg text-sm transition-all ${
                filter === ch
                  ? "bg-[#00d4ff] text-[#0a0e27] font-semibold"
                  : "bg-[#1e293b] text-gray-400 hover:text-[#00d4ff]"
              }`}
            >
              {ch === "all" ? "All" : ch}
            </button>
          ))}
        </div>

        <div className="relative flex-1 max-w-xs">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search transactions..."
            className="w-full pl-10 pr-4 py-2 rounded-lg bg-[#1e293b] border border-[#00d4ff]/20 text-white placeholder-gray-500 focus:border-[#00d4ff] focus:outline-none"
          />
        </div>
      </motion.div>

      {/* Transaction Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="rounded-xl bg-[#0f172a] border border-[#00d4ff]/20 overflow-hidden"
      >
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-[#1e293b] border-b border-[#00d4ff]/20">
              <tr>
                <th className="px-4 py-3 text-left text-sm text-gray-400">Time</th>
                <th className="px-4 py-3 text-left text-sm text-gray-400">Transaction ID</th>
                <th className="px-4 py-3 text-left text-sm text-gray-400">From</th>
                <th className="px-4 py-3 text-left text-sm text-gray-400">To</th>
                <th className="px-4 py-3 text-left text-sm text-gray-400">Channel</th>
                <th className="px-4 py-3 text-right text-sm text-gray-400">Amount</th>
                <th className="px-4 py-3 text-center text-sm text-gray-400">Risk %</th>
                <th className="px-4 py-3 text-center text-sm text-gray-400">Status</th>
              </tr>
            </thead>
            <tbody>
              {filteredTransactions.map((tx, index) => (
                <motion.tr
                  key={tx.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className={`border-b border-[#00d4ff]/10 hover:bg-[#1e293b]/50 transition-colors ${
                    tx.status === "flagged" || tx.status === "blocked"
                      ? "animate-pulse-slow shadow-[0_0_15px_rgba(251,191,36,0.2)]"
                      : ""
                  }`}
                >
                  <td className="px-4 py-3 text-sm text-gray-300">{tx.time}</td>
                  <td className="px-4 py-3 text-sm font-mono text-[#00d4ff]">{tx.id}</td>
                  <td className="px-4 py-3 text-sm text-gray-300">{tx.from}</td>
                  <td className="px-4 py-3 text-sm text-gray-300">{tx.to}</td>
                  <td className="px-4 py-3">
                    <span className="inline-block px-2 py-1 rounded text-xs bg-[#00d4ff]/20 text-[#00d4ff]">{tx.channel}</span>
                  </td>
                  <td className="px-4 py-3 text-sm text-right text-white font-semibold">₹{tx.amount.toLocaleString()}</td>
                  <td className="px-4 py-3 text-center">
                    <span className={`text-sm ${tx.risk > 70 ? "text-[#ef4444]" : tx.risk > 40 ? "text-[#fbbf24]" : "text-[#10b981]"}`}>
                      {tx.risk.toFixed(1)}%
                    </span>
                  </td>
                  <td className="px-4 py-3 text-center">
                    <span className={`inline-block px-2 py-1 rounded text-xs border ${getStatusColor(tx.status)}`}>
                      {tx.status.toUpperCase()}
                    </span>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>

      {/* Side Panel Info */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="rounded-xl bg-[#0f172a] border border-[#fbbf24]/20 p-6"
      >
        <h3 className="text-lg font-semibold text-[#fbbf24] mb-4">Triggered Subgraph Extraction</h3>
        <p className="text-sm text-gray-400 mb-4">
          When a transaction is flagged, the system automatically extracts a 2-hop subgraph for detailed analysis
        </p>
        <div className="grid grid-cols-3 gap-3 text-xs">
          <div className="p-3 rounded-lg bg-[#1e293b] border border-[#00d4ff]/20 text-center">
            <div className="text-[#00d4ff] font-semibold mb-1">Source</div>
            <div className="text-gray-400">Original sender</div>
          </div>
          <div className="p-3 rounded-lg bg-[#1e293b] border border-[#fbbf24]/20 text-center">
            <div className="text-[#fbbf24] font-semibold mb-1">Transit</div>
            <div className="text-gray-400">Suspicious node</div>
          </div>
          <div className="p-3 rounded-lg bg-[#1e293b] border border-[#ef4444]/20 text-center">
            <div className="text-[#ef4444] font-semibold mb-1">Sink</div>
            <div className="text-gray-400">Final destination</div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
