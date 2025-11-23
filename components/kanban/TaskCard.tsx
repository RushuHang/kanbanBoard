"use client";

import { motion } from "framer-motion";
import { Pencil, Trash2 } from "lucide-react";

type TaskCardProps = {
  title: string;
  description?: string;
  onDelete?: () => void;
  onEdit?: () => void;
};

export function TaskCard({
  title,
  description,
  onDelete,
  onEdit,
}: TaskCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.18 }}
      className="relative box-border w-full rounded-xl border border-gray-200/80 bg-white p-3 shadow-sm"
    >
      <div
        className="absolute right-2 top-2 flex gap-1 text-[11px]"
        onPointerDown={(e) => e.stopPropagation()}
        onMouseDown={(e) => e.stopPropagation()}
        onClick={(e) => e.stopPropagation()}
      >
        {onEdit && (
          <button
            onClick={(e) => {
              e.stopPropagation();
              onEdit();
            }}
            className="rounded p-[3px] text-gray-400 hover:bg-gray-100 hover:text-blue-600"
            title="Edit"
          >
            <Pencil size={14} strokeWidth={2} />
          </button>
        )}

        {onDelete && (
          <button
            onClick={(e) => {
              e.stopPropagation();
              onDelete();
            }}
            className="rounded p-[3px] text-gray-400 hover:bg-red-50 hover:text-red-600"
            title="Delete"
          >
            <Trash2 size={14} strokeWidth={2} />
          </button>
        )}
      </div>

      <h3 className="pr-8 text-sm font-semibold text-gray-900">{title}</h3>

      {description && (
        <p className="mt-1 text-xs text-gray-600 line-clamp-3">
          {description}
        </p>
      )}
    </motion.div>
  );
}
