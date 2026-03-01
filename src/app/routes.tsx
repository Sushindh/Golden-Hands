import { createBrowserRouter } from "react-router";
import { Root } from "./pages/Root";
import { Landing } from "./pages/Landing";
import { Architecture } from "./pages/Architecture";
import { TransactionMonitor } from "./pages/TransactionMonitor";
import { GraphDashboard } from "./pages/GraphDashboard";
import { MuleDetection } from "./pages/MuleDetection";
import { ModelOptimization } from "./pages/ModelOptimization";
import { AlertManagement } from "./pages/AlertManagement";
import { Settings } from "./pages/Settings";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: Landing },
      { path: "architecture", Component: Architecture },
      { path: "monitor", Component: TransactionMonitor },
      { path: "graph", Component: GraphDashboard },
      { path: "detection", Component: MuleDetection },
      { path: "model", Component: ModelOptimization },
      { path: "alerts", Component: AlertManagement },
      { path: "settings", Component: Settings },
    ],
  },
]);
