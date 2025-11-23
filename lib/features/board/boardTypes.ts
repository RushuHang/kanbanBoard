export type Task = {
  id: string;
  title: string;
  description?: string;
};

export type ColumnId = "todo" | "inProgress" | "done";

export type Column = {
  id: ColumnId;
  title: string;
  taskIds: string[];
};

export type BoardState = {
  tasks: Record<string, Task>;
  columns: Column[];
};
