import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { BoardState, ColumnId, Task } from "./boardTypes";

const initialState: BoardState = {
  tasks: {
    "1": {
      id: "1",
      title: "Set up project",
      description: "Creating initial for project",
    },
    "2": {
      id: "2",
      title: "Design Kanban columns",
      description: "To Do, In Progress, Done.",
    },
    "3": {
      id: "3",
      title: "Adding dnd",
      description: "dnd kit",
    },
    "4": {
      id: "4",
      title: "Install Next.js",
      description: "Project initialized successfully.",
    },
  },
  columns: [
    {
      id: "todo",
      title: "To Do",
      taskIds: ["1", "2"],
    },
    {
      id: "inProgress",
      title: "In Progress",
      taskIds: ["3"],
    },
    {
      id: "done",
      title: "Done",
      taskIds: ["4"],
    },
  ],
};

type AddTaskPayload = {
  columnId: ColumnId;
  title: string;
  description?: string;
};

type UpdateTaskPayload = {
  taskId: string;
  title: string;
  description?: string;
};

type RemoveTaskPayload = {
  columnId: ColumnId;
  taskId: string;
};

type MoveTaskPayload = {
  fromColumnId: ColumnId;
  toColumnId: ColumnId;
  taskId: string;
  toIndex: number;
};

const boardSlice = createSlice({
  name: "board",
  initialState,
  reducers: {
    addTask: (state, action: PayloadAction<AddTaskPayload>) => {
      const { columnId, title, description } = action.payload;
      const id = Date.now().toString();
      const task: Task = { id, title, description };

      state.tasks[id] = task;

      const column = state.columns.find((c) => c.id === columnId);
      if (column) {
        column.taskIds.push(id);
      }
    },
    updateTask: (state, action: PayloadAction<UpdateTaskPayload>) => {
      const { taskId, title, description } = action.payload;
      const task = state.tasks[taskId];
      if (task) {
        task.title = title;
        task.description = description;
      }
    },
    removeTask: (state, action: PayloadAction<RemoveTaskPayload>) => {
      const { columnId, taskId } = action.payload;

      const column = state.columns.find((c) => c.id === columnId);
      if (column) {
        column.taskIds = column.taskIds.filter((id) => id !== taskId);
      }

      delete state.tasks[taskId];
    },
    moveTask: (state, action: PayloadAction<MoveTaskPayload>) => {
      const { fromColumnId, toColumnId, taskId, toIndex } = action.payload;

      const fromColumn = state.columns.find((c) => c.id === fromColumnId);
      const toColumn = state.columns.find((c) => c.id === toColumnId);

      if (!fromColumn || !toColumn) return;

      fromColumn.taskIds = fromColumn.taskIds.filter((id) => id !== taskId);

      const safeIndex = Math.min(
        Math.max(toIndex, 0),
        toColumn.taskIds.length
      );
      toColumn.taskIds.splice(safeIndex, 0, taskId);
    },
  },
});

export const { addTask, updateTask, removeTask, moveTask } = boardSlice.actions;
export const boardReducer = boardSlice.reducer;
export type { BoardState, ColumnId, Task };
