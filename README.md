# HR Workflow Designer

## Overview
This project is a prototype of a visual HR workflow builder. It allows users to create, edit, connect, and execute workflows using a node-based interface.

## Features
- Visual workflow canvas using React Flow
- Multiple node types:
  - Start Node
  - Task Node
  - Approval Node
  - End Node
- Dynamic node configuration panel
- Add nodes dynamically
- Connect nodes using edges
- Workflow execution using graph traversal
- Cycle detection to prevent invalid workflows
- Workflow output panel (step-by-step execution)
- Export workflow as JSON

## Tech Stack
- React (Vite)
- TypeScript
- React Flow (@xyflow/react)

## How to Run
```bash
npm install
npm run dev
