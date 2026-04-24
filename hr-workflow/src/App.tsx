import { useState } from "react";
import {
  ReactFlow,
  MiniMap,
  Controls,
  Background,
  addEdge,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";

const initialNodes = [
  {
    id: "1",
    position: { x: 100, y: 100 },
    data: { label: "Start Node", type: "start" },
  },
  {
    id: "2",
    position: { x: 300, y: 100 },
    data: { label: "Task Node: Upload Docs", type: "task" },
  },
  {
    id: "3",
    position: { x: 500, y: 100 },
    data: { label: "Approval Node", type: "approval" },
  },
  {
    id: "4",
    position: { x: 700, y: 100 },
    data: { label: "End Node", type: "end" },
  },
];

const initialEdges = [
  { id: "e1-2", source: "1", target: "2" },
  { id: "e2-3", source: "2", target: "3" },
  { id: "e3-4", source: "3", target: "4" },
];

export default function App() {
  const [nodes, setNodes] = useState(initialNodes);
  const [edges, setEdges] = useState(initialEdges);
  const [selectedNode, setSelectedNode] = useState<any>(null);
  const [result, setResult] = useState<string[]>([]);
  const [error, setError] = useState<string>("");

  const onConnect = (params: any) => {
    setEdges((eds) => addEdge(params, eds));
  };

  const onNodeClick = (_: any, node: any) => {
    setSelectedNode(node);
  };

  const updateLabel = (value: string) => {
    if (!selectedNode) return;

    const updated = nodes.map((n) =>
      n.id === selectedNode.id
        ? { ...n, data: { ...n.data, label: value } }
        : n
    );

    setNodes(updated);
    setSelectedNode({ ...selectedNode, data: { label: value } });
  };

  // 🔥 REAL workflow execution
  const runWorkflow = () => {
    setResult([]);
    setError("");

    const startNode = nodes.find((n) => n.data.type === "start");

    if (!startNode) {
      setError("No Start Node found!");
      return;
    }

    let current = startNode;
    const steps = [current.data.label];
    const visited = new Set();

    while (true) {
      if (visited.has(current.id)) {
        setError("Cycle detected in workflow!");
        return;
      }

      visited.add(current.id);

      const nextEdge = edges.find((e) => e.source === current.id);

      if (!nextEdge) break;

      const nextNode = nodes.find((n) => n.id === nextEdge.target);

      if (!nextNode) break;

      steps.push(nextNode.data.label);
      current = nextNode;

      if (current.data.type === "end") break;
    }

    if (current.data.type !== "end") {
      setError("Workflow did not reach an End node!");
      return;
    }

    setResult(steps);
  };

  const addNode = (type: string) => {
    const newId = (nodes.length + 1).toString();

    const newNode = {
      id: newId,
      position: { x: 200 + nodes.length * 100, y: 200 },
      data: {
        label: `${type.toUpperCase()} Node`,
        type: type,
      },
    };

    setNodes([...nodes, newNode]);
  };
  // ✅ ADD HERE
const exportWorkflow = () => {
  const workflow = {
    nodes,
    edges,
  };

  const json = JSON.stringify(workflow, null, 2);

  console.log(json);

  alert("Workflow JSON printed in console!");
};
  return (
    <div style={{ display: "flex", height: "100vh" }}>
      {/* LEFT: FLOW */}
      <div style={{ flex: 3 }}>
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodeClick={onNodeClick}
          onConnect={onConnect}
        >
          <MiniMap />
          <Controls />
          <Background />
        </ReactFlow>
      </div>

      {/* RIGHT PANEL */}
      <div style={{ flex: 1, padding: "10px", borderLeft: "1px solid gray" }}>
        <h3>Edit Node</h3>

        {selectedNode ? (
          <>
            <p>ID: {selectedNode.id}</p>
            <p>Type: {selectedNode.data.type}</p>

            {/* START */}
            {selectedNode.data.type === "start" && (
              <>
                <label>Start Title:</label><br />
                <input
                  value={selectedNode.data.label}
                  onChange={(e) => updateLabel(e.target.value)}
                />
              </>
            )}

            {/* TASK */}
            {selectedNode.data.type === "task" && (
              <>
                <label>Task Title:</label><br />
                <input
                  value={selectedNode.data.label}
                  onChange={(e) => updateLabel(e.target.value)}
                />
                <br /><br />
                <label>Description:</label><br />
                <input placeholder="Enter description" />
                <br /><br />
                <label>Assignee:</label><br />
                <input placeholder="Enter assignee" />
              </>
            )}

            {/* APPROVAL */}
            {selectedNode.data.type === "approval" && (
              <>
                <label>Approval Title:</label><br />
                <input
                  value={selectedNode.data.label}
                  onChange={(e) => updateLabel(e.target.value)}
                />
                <br /><br />
                <label>Approver Role:</label><br />
                <input placeholder="Manager / HR" />
              </>
            )}

            {/* END */}
            {selectedNode.data.type === "end" && (
              <>
                <label>End Message:</label><br />
                <input
                  value={selectedNode.data.label}
                  onChange={(e) => updateLabel(e.target.value)}
                />
              </>
            )}
          </>
        ) : (
          <p>Click a node to edit</p>
        )}

        <hr />

        <h4>Add Nodes</h4>
        <button onClick={() => addNode("task")}>Add Task</button>
        <br /><br />
        <button onClick={() => addNode("approval")}>Add Approval</button>
        <br /><br />
        <button onClick={() => addNode("end")}>Add End</button>

        <hr />

        <button onClick={runWorkflow}>Run Workflow</button>
        <br /><br />
<button onClick={exportWorkflow}>Export JSON</button>

        {/* ERROR */}
        {error && (
          <div style={{ color: "red", marginTop: "10px" }}>
            {error}
          </div>
        )}

        <h4>Workflow Output</h4>

        {/* RESULT */}
        {result.length > 0 && (
          <div style={{ background: "#f5f5f5", padding: "10px", borderRadius: "6px" }}>
            {result.map((step, index) => (
              <div key={index}>
                {index + 1}. {step}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}