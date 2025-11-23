"use client";

import React from "react";
import { useDraggable, useDndContext } from "@dnd-kit/core";
import { CSS } from "@dnd-kit/utilities";
import type { Task } from "@/lib/features/board";
import { TaskCard } from "./TaskCard";

type DraggableTaskProps = {
  task: Task;
  onEdit: () => void;
  onDelete: () => void;
};

export function DraggableTask({
  task,
  onEdit,
  onDelete,
}: DraggableTaskProps) {
  const { attributes, listeners, setNodeRef, transform } = useDraggable({
    id: task.id,
  });

  const { active } = useDndContext();
  const isDragging = active?.id === task.id;

  const style: React.CSSProperties = {
    transform:
      !isDragging && transform
        ? CSS.Translate.toString(transform)
        : undefined,
    cursor: isDragging ? "grabbing" : "grab",
  };

  return (
    <div ref={setNodeRef} style={style} {...listeners} {...attributes}>
      <div className={isDragging ? "opacity-0" : "opacity-100"}>
        <TaskCard
          title={task.title}
          description={task.description}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      </div>
    </div>
  );
}
