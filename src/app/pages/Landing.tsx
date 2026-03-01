import { Link } from "react-router";
import { motion } from "motion/react";
import { Network, TrendingUp, Shield, ArrowRight, Smartphone, Wallet, Landmark } from "lucide-react";

export function Landing() {
  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#0f172a] via-[#1e293b] to-[#0f172a] border border-[#00d4ff]/20 p-12 md:p-16"
      >
        {/* Animated Background */}
        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            animate={{
              x: [0, 100, 0],
              y: [0, 50, 0],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: "linear",
            }}
            className="absolute top-0 left-0 w-96 h-96 bg-[#00d4ff]/10 rounded-full blur-3xl"
          />
          <motion.div
            animate={{
              x: [0, -100, 0],
              y: [0, -50, 0],
            }}
            transition={{
              duration: 15,
              repeat: Infinity,
              ease: "linear",
            }}
            className="absolute bottom-0 right-0 w-96 h-96 bg-[#8b5cf6]/10 rounded-full blur-3xl"
          />
        </div>

        <div className="relative z-10 text-center max-w-4xl mx-auto space-y-6">
          <motion.h1
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-[#00d4ff] via-[#00ffff] to-[#8b5cf6] bg-clip-text text-transparent"
          >
            MuleNet – Real-Time Cross-Channel Money Mule Detection
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-xl text-gray-300"
          >
            Detecting transit accounts in real-time using temporal subgraph GNNs
          </motion.p>

          {/* Flow Animation */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="flex items-center justify-center gap-4 py-8"
          >
            {[
              { icon: Smartphone, label: "App" },
              { icon: Wallet, label: "Wallet" },
              { icon: Landmark, label: "ATM" },
            ].map((item, index) => (
              <div key={item.label} className="flex items-center gap-4">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.8 + index * 0.2 }}
                  className="flex flex-col items-center gap-2"
                >
                  <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-[#00d4ff]/20 to-[#8b5cf6]/20 border border-[#00d4ff]/30 flex items-center justify-center">
                    <item.icon className="w-8 h-8 text-[#00d4ff]" />
                  </div>
                  <span className="text-sm text-gray-400">{item.label}</span>
                </motion.div>
                {index < 2 && (
                  <motion.div
                    animate={{
                      x: [0, 10, 0],
                      opacity: [0.5, 1, 0.5],
                    }}
                    transition={{
                      duration: 1.5,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  >
                    <ArrowRight className="w-6 h-6 text-[#00d4ff]" />
                  </motion.div>
                )}
              </div>
            ))}
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 }}
            className="flex flex-wrap gap-4 justify-center"
          >
            <Link
              to="/graph"
              className="px-8 py-3 rounded-lg bg-gradient-to-r from-[#00d4ff] to-[#00ffff] text-[#0a0e27] font-semibold hover:shadow-[0_0_30px_rgba(0,212,255,0.5)] transition-all flex items-center gap-2"
            >
              View Live Dashboard
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              to="/architecture"
              className="px-8 py-3 rounded-lg bg-[#1e293b] border border-[#00d4ff]/30 text-[#00d4ff] font-semibold hover:bg-[#00d4ff]/10 transition-all"
            >
              Explore Architecture
            </Link>
          </motion.div>
        </div>
      </motion.section>

      {/* Feature Cards */}
      <section className="grid md:grid-cols-3 gap-6">
        {[
          {
            icon: Network,
            title: "Cross-Channel Fraud",
            description: "Detects suspicious money flows across App, Web, UPI, ATM, and Wallet channels in real-time",
            color: "#00d4ff",
          },
          {
            icon: TrendingUp,
            title: "Graph-Based Detection",
            description: "Uses temporal Graph Neural Networks to identify behavioral patterns of transit accounts",
            color: "#8b5cf6",
          },
          {
            icon: Shield,
            title: "Explainable AI Alerts",
            description: "Every detection includes clear explanations with subgraph visualization and risk scoring",
            color: "#00ffff",
          },
        ].map((feature, index) => (
          <motion.div
            key={feature.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2 + index * 0.2 }}
            className="group relative overflow-hidden rounded-xl bg-[#0f172a] border border-[#00d4ff]/20 p-6 hover:border-[#00d4ff]/50 transition-all"
          >
            <div
              className="absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-10 transition-opacity"
              style={{
                background: `linear-gradient(135deg, ${feature.color}40, transparent)`,
              }}
            />
            <div className="relative z-10 space-y-4">
              <div
                className="w-14 h-14 rounded-lg flex items-center justify-center"
                style={{
                  background: `linear-gradient(135deg, ${feature.color}20, ${feature.color}10)`,
                  border: `1px solid ${feature.color}30`,
                }}
              >
                <feature.icon className="w-7 h-7" style={{ color: feature.color }} />
              </div>
              <h3 className="text-xl font-semibold text-white">{feature.title}</h3>
              <p className="text-gray-400">{feature.description}</p>
            </div>
          </motion.div>
        ))}
      </section>

      {/* Stats Section */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { value: "99.2%", label: "Detection Rate" },
          { value: "<50ms", label: "Response Time" },
          { value: "5M+", label: "Transactions/Day" },
          { value: "0.01%", label: "False Positive" },
        ].map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.6 + index * 0.1 }}
            className="text-center p-6 rounded-xl bg-gradient-to-br from-[#1e293b] to-[#0f172a] border border-[#00d4ff]/20"
          >
            <div className="text-3xl font-bold text-[#00d4ff] mb-2">{stat.value}</div>
            <div className="text-sm text-gray-400">{stat.label}</div>
          </motion.div>
        ))}
      </section>
    </div>
  );
}
