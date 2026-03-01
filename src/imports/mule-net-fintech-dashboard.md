Design a modern, hackathon-ready fintech web dashboard UI for an AI system called “MuleNet” that detects cross-channel money mule accounts using Graph Neural Networks, temporal graphs, and quantum-enhanced analytics. The UI should feel professional, futuristic, and data-driven, suitable for a national-level hackathon demo and a banking research prototype.

🔹 Overall Design Style

Theme: Dark fintech + neon highlights

Color palette: Deep navy/black background, electric blue, cyan, violet, red for risk alerts

Fonts: Clean, modern (Inter / SF Pro / Roboto)

Visual language: Graphs, nodes, edges, flows, pulses, timelines

Use glassmorphism, soft shadows, subtle gradients

Include micro-animations (flowing edges, pulsing nodes, loading transitions)

Design should work well for live demo projection

📄 Pages & Screens (MUST INCLUDE ALL)
1️⃣ Landing / Overview Page

Purpose: Explain the idea visually in 10 seconds

Elements:

Hero title: “MuleNet – Real-Time Cross-Channel Money Mule Detection”

Animated background showing App → Wallet → ATM money flow

Short tagline:

“Detecting transit accounts in real-time using temporal subgraph GNNs”

Three animated cards:

Cross-channel fraud

Graph-based detection

Explainable AI alerts

CTA buttons:

“View Live Dashboard”

“Explore Architecture”

2️⃣ High-Level Pipeline Architecture Page

Purpose: Visual storytelling for judges

Show a horizontal animated pipeline with labeled stages:

Data Aggregation

Icons for App, Web, ATM, UPI

Streaming arrows flowing into a single ingestion node

Hybrid Simulation Engine

Real data + simulated mule behavior

Tooltip explaining “UPI → Wallet → ATM in <10 minutes”

Feature Engineering

Cards showing:

Time delta

Geo-distance vs time

Device/IP reuse

Dynamic Entity Graph

Live updating graph visualization

Nodes: Users, Accounts, Wallets, Devices, ATMs

Edges animated by velocity

QML + GNN Core

Quantum circuit icon feeding embeddings into a graph network

Highlight “Quantum-enhanced node embeddings”

Risk Scoring & Blocking

Risk meter

“BLOCKED” status animation

Include hover animations and tooltips explaining each stage.

3️⃣ Live Transaction Monitor Page

Purpose: Real-time credibility

Components:

Streaming transaction table (auto-updating)

Time | From | To | Channel | Amount | Status

Transactions visually glow when flagged

Filter by:

Channel

Risk score

Time window

Side panel:

“Triggered Subgraph Extracted (2-hop)”

4️⃣ Graph Intelligence Dashboard (CORE PAGE)

Purpose: This wins hackathons

Main section:

Interactive graph visualization

Nodes:

Green = Safe

Yellow = Watch

Red = Mule

Edge thickness = transaction amount

Edge animation speed = transaction velocity

Controls:

Time slider (Last 1h / 24h / 7d)

Toggle:

Show Device links

Show ATM hops

Show IP sharing

Clicking a node opens:

Node profile (Role: Source / Transit / Sink)

Holding time

Fan-in / Fan-out

Risk score

5️⃣ Mule Detection & Explainability Page

Purpose: Reduce false positives (very important)

For a flagged account:

Risk score gauge

Explanation cards:

“Forwarded funds within 2 minutes”

“Connected unrelated entities”

“Multiple channel hops detected”

Timeline view of transactions

Graph highlight showing why this node is classified as a mule

Include a badge:

“Transit Behavior Detected”

6️⃣ Model & Optimization Page (Research Angle)

Purpose: Impress technically

Sections:

GNN architecture visualization (GraphSAGE / TGN)

QML Feature Encoding flow:

Classical features → Quantum feature map → Embeddings

PFO Optimization panel:

Animated tuning of:

Learning rate

Thresholds

Subgraph size

Status indicator:

“Adaptive learning enabled – no offline retraining”

7️⃣ Alert & Action Management Page

Purpose: Show real-world deployment

Components:

Alert queue

Action taken:

Block transaction

Freeze account

Send for review

Confidence score

Manual override button (human-in-the-loop)

8️⃣ Admin / Settings Page

Purpose: Completeness

Settings:

Risk threshold slider

Subgraph hop limit

Time window configuration

Enable/disable QML layer

Simulation intensity control

🎞️ Animations & Interactions (IMPORTANT)

Money flows animate along graph edges

Risk nodes pulse red

Smooth transitions between pages

Loading states show “Building Subgraph…”

Hover tooltips explain ML decisions

🎯 Final Design Goal

The UI should make it instantly clear that:

This is not rule-based

This is graph + time aware

This detects behavioral transit accounts

This works in real time

This is bank-deployable