# HR Workflow Designer Module

A visual workflow designer for HR processes built with React and React Flow. This prototype enables HR admins to create, configure, and test workflows for onboarding, leave approvals, document verification, and more.



## 📋 Features

### Workflow Canvas (React Flow)
- **Drag-and-drop interface** - Intuitive node placement from sidebar
- **5 Node Types:**
  - **Start Node** - Workflow entry point with metadata support
  - **Task Node** - Human tasks with assignee, due date, and custom fields
  - **Approval Node** - Manager/HR approval steps with role selection
  - **Automated Step Node** - System-triggered actions (email, documents, etc.)
  - **End Node** - Workflow completion with summary option
- **Edge connections** - Connect nodes with animated, smooth-step edges
- **Selection & editing** - Click any node to configure it
- **Delete support** - Remove nodes/edges with backspace or delete button
- **Zoom & pan** - Full canvas navigation with mini-map
- **Grid snapping** - Aligned node placement
- 
## 📸 Workflow Designer – Output Screenshot

Below is a sample HR onboarding workflow created and simulated using the Workflow Designer.

![HR Workflow Designer Output](./assets/hr-workflow-designer.png)


### Workflow Sandbox Panel
- **Run Simulation** - Validates and executes workflow step-by-step
- **Validation Checks:**
  - Start node required (exactly one)
  - End node required
  - No disconnected nodes
  - No cycles detected
  - Start node has no incoming edges
  - End node has no outgoing edges
- **Execution Log** - Visual timeline of simulated steps
- **Export/Import** - Save and load workflows as JSON
- **Clear Canvas** - Reset to empty state

### Design Decisions

1. **Separation of Concerns**
   - Canvas logic isolated in `WorkflowCanvas.tsx`
   - Node rendering in dedicated components
   - API logic in `mockApi.ts`
   - State management in custom hooks

2. **Type Safety**
   - Full TypeScript coverage
   - Discriminated unions for node data types
   - Strict interfaces for API contracts

3. **Modular Forms**
   - Each node type has its own form component
   - Easy to extend with new node types
   - Dynamic parameter rendering for automated actions

4. **Scalable State**
   - React Flow's built-in state management
   - Custom hooks for workflow operations
   - Clean serialization for export/import

## 🛠 How to Run

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

## 🎯 What's Implemented

✅ React Flow canvas with drag-and-drop  
✅ 5 custom node types with unique styling  
✅ Node configuration forms with dynamic fields  
✅ Key-value pair support (metadata, custom fields)  
✅ Mock API for automation actions  
✅ Workflow simulation with validation  
✅ Step-by-step execution log  
✅ Cycle detection in workflows  
✅ Export/Import as JSON  
✅ MiniMap and zoom controls  
✅ Responsive, professional UI  

## 🚧 Future Improvements

Given more time, these features could be added:

- **Undo/Redo** - Command history for canvas operations
- **Auto-layout** - Automatic node arrangement
- **Conditional edges** - Branch logic based on conditions
- **Node validation indicators** - Visual error markers on invalid nodes
- **Keyboard shortcuts** - Full keyboard navigation
- **Collaboration** - Real-time multi-user editing
- **Templates** - Pre-built workflow templates (onboarding, leave request)
- **Version history** - Track changes over time

## 📚 Technologies Used

- **React 18** - UI framework
- **React Flow** - Visual node-based editor
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **shadcn/ui** - UI components
- **Vite** - Build tool


