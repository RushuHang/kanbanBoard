"use client";

import React, { useState } from "react";
import { useDroppable } from "@dnd-kit/core";
import type { Task, ColumnId } from "@/lib/features/board";
import { useAppDispatch } from "@/lib/store";
import { addTask, updateTask, removeTask } from "@/lib/features/board";
import { DraggableTask } from "./DraggableTask";
import { toast } from "react-toastify";
import { AnimatePresence } from "framer-motion";
import { AddTaskModal } from "./AddTaskModal";
import { EditTaskModal } from "./EditTaskModal";

type ColumnProps = {
  title: string;
  columnId: ColumnId;
  tasks: Task[];
};

export function Column({ title, columnId, tasks }: ColumnProps) {
  const dispatch = useAppDispatch();
  const { setNodeRef, isOver } = useDroppable({ id: columnId });

  const [isAddOpen, setIsAddOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  const openAdd = () => {
    setIsAddOpen(true);
  };

  const closeAdd = () => {
    setIsAddOpen(false);
  };

  const handleAddSubmit = (taskTitle: string, taskDescription: string) => {
    const trimmedTitle = taskTitle.trim();
    const trimmedDescription = taskDescription.trim();
    if (!trimmedTitle) return;

    dispatch(
      addTask({
        columnId,
        title: trimmedTitle,
        description: trimmedDescription || undefined,
      })
    );

    toast.success("Task added");
    closeAdd();
  };

  const openEdit = (task: Task) => {
    setEditingTask(task);
  };

  const closeEdit = () => {
    setEditingTask(null);
  };

  const handleEditSubmit = (taskTitle: string, taskDescription: string) => {
    if (!editingTask) return;

    const trimmedTitle = taskTitle.trim();
    const trimmedDescription = taskDescription.trim();
    if (!trimmedTitle) return;

    dispatch(
      updateTask({
        taskId: editingTask.id,
        title: trimmedTitle,
        description: trimmedDescription || undefined,
      })
    );

    toast.success("Task updated");
    closeEdit();
  };

  return (
    <>
      <section
        className={`min-w-0 flex min-h-[60vh] flex-col rounded-2xl border bg-white/80 px-4 py-3 shadow-sm transition-colors ${
          isOver ? "border-blue-400 bg-blue-50/60" : "border-gray-200/80"
        }`}
      >
        <header className="mb-3 flex items-center justify-between">
          <h2 className="text-sm font-semibold text-gray-800">{title}</h2>

          <span className="rounded-full bg-gray-100 px-2 py-0.5 text-[11px] font-medium text-gray-600">
            {tasks.length}
          </span>
        </header>

        <div ref={setNodeRef} className="flex-1 space-y-2 overflow-y-auto pr-1">
          <AnimatePresence mode="popLayout">
            {tasks.map((task) => (
              <DraggableTask
                key={task.id}
                task={task}
                onDelete={() => {
                  dispatch(removeTask({ columnId, taskId: task.id }));
                  toast.success("Task deleted");
                }}
                onEdit={() => openEdit(task)}
              />
            ))}
          </AnimatePresence>
        </div>

        <button
          type="button"
          className="mt-3 rounded-lg border border-dashed border-gray-300 bg-gray-50 px-3 py-2 text-xs font-medium text-gray-600 hover:border-gray-400 hover:bg-gray-100"
          onClick={openAdd}
        >
          + Add task
        </button>
      </section>

      <AddTaskModal
        isOpen={isAddOpen}
        columnTitle={title}
        onClose={closeAdd}
        onSubmit={handleAddSubmit}
      />

      <EditTaskModal
        isOpen={!!editingTask}
        columnTitle={title}
        initialTitle={editingTask?.title ?? ""}
        initialDescription={editingTask?.description ?? ""}
        onClose={closeEdit}
        onSubmit={handleEditSubmit}
      />
    </>
  );
}
