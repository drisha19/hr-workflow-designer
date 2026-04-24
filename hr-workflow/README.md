# HR Workflow Designer (Prototype)

## What I Built
A minimal HR workflow designer where users can:
- View workflow nodes (Start, Task, End)
- Click and edit node labels
- Simulate workflow execution

## Features
- Interactive canvas using React Flow
- Node selection and editing panel
- Basic workflow simulation
- Simple validation

## Tech Stack
- React (Vite)
- TypeScript
- React Flow

## How to Run
```bash
npm install
npm run dev

## Additional Features

- Edge-based workflow execution using graph traversal
- Cycle detection to prevent invalid flows
- Workflow export as JSON for backend integration
- Dynamic node creation and connection

## Future Improvements

- Persist workflows using backend APIs
- Drag-and-drop node palette
- Advanced validation (multiple paths, conditions)