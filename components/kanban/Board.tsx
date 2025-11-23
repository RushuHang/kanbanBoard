"use client";

import React, { useState } from "react";
import {
  DndContext,
  DragEndEvent,
  DragStartEvent,
  DragOverlay,
} from "@dnd-kit/core";
import { useAppDispatch, useAppSelector } from "@/lib/store";
import { Column } from "./Column";
import { moveTask } from "@/lib/features/board";
import type {
  Column as ColumnType,
  ColumnId,
  Task,
} from "@/lib/features/board";
import { TaskCard } from "./TaskCard";
import { Pencil, Trash2 } from "lucide-react";

export function Board() {
  const dispatch = useAppDispatch();
  const columns = useAppSelector((state) => state.board.columns);
  const tasks = useAppSelector((state) => state.board.tasks);

  const [activeTask, setActiveTask] = useState<Task | null>(null);

  const handleDragStart = (event: DragStartEvent) => {
    const id = event.active.id as string;
    const task = tasks[id];
    if (task) setActiveTask(task);
  };

  const handleDragEnd = (event: DragEndEvent) => {
    setActiveTask(null);

    const { active, over } = event;
    if (!over) return;

    const taskId = active.id as string;
    const targetColumnId = over.id as ColumnId;

    const fromColumn = columns.find((c: ColumnType) =>
      c.taskIds.includes(taskId)
    );
    const toColumn = columns.find((c: ColumnType) => c.id === targetColumnId);

    if (!fromColumn || !toColumn) return;
    if (fromColumn.id === toColumn.id) return;

    dispatch(
      moveTask({
        fromColumnId: fromColumn.id,
        toColumnId: toColumn.id,
        taskId,
        toIndex: toColumn.taskIds.length,
      })
    );
  };

  return (
    <DndContext
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      onDragCancel={() => setActiveTask(null)}
    >
      <div className="mx-auto flex min-h-[80vh] w-full max-w-6xl flex-col gap-5 py-8">
        <header className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight text-gray-900">
              Kanban Board
            </h1>
            <p className="mt-1 flex items-center gap-1 text-xs text-gray-500">
              Drag cards between columns. Use{" "}
              <span className="inline-flex items-center">
                <Pencil size={14} strokeWidth={2} />
              </span>{" "}
              to edit and{" "}
              <span className="inline-flex items-center">
                <Trash2 size={14} strokeWidth={2} />
              </span>{" "}
              to delete.
            </p>
          </div>

        </header>

        <div className="grid flex-1 w-full grid-cols-1 gap-4 overflow-x-hidden md:grid-cols-3">
          {columns.map((column: ColumnType) => {
            const columnTasks = column.taskIds
              .map((id) => tasks[id])
              .filter(Boolean) as Task[];

            return (
              <Column
                key={column.id}
                title={column.title}
                columnId={column.id}
                tasks={columnTasks}
              />
            );
          })}
        </div>
      </div>

      <DragOverlay>
        {activeTask && (
          <div className="w-[260px]">
            <TaskCard
              title={activeTask.title}
              description={activeTask.description}
            />
          </div>
        )}
      </DragOverlay>
    </DndContext>
  );
}
