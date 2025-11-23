"use client";

import React, { useState, FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";

type EditTaskModalProps = {
  isOpen: boolean;
  columnTitle: string;
  initialTitle: string;
  initialDescription?: string;
  onClose: () => void;
  onSubmit: (title: string, description: string) => void;
};

export function EditTaskModal({
  isOpen,
  columnTitle,
  initialTitle,
  initialDescription = "",
  onClose,
  onSubmit,
}: EditTaskModalProps) {
  const [title, setTitle] = useState(initialTitle);
  const [description, setDescription] = useState(initialDescription);

  const handleOpen = () => {
    setTitle(initialTitle);
    setDescription(initialDescription);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSubmit(title, description);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          onAnimationStart={handleOpen}
        >
          <motion.div
            className="w-full max-w-md rounded-2xl bg-white p-5 shadow-xl"
            initial={{ scale: 0.9, opacity: 0, y: 12 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 12 }}
            transition={{ duration: 0.18 }}
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="text-sm font-semibold text-gray-900">
              Edit task – {columnTitle}
            </h2>

            <form
              onSubmit={handleSubmit}
              className="mt-3 space-y-2 text-xs"
            >
              <input
                type="text"
                className="w-full rounded-md border border-gray-300 px-2 py-1 text-gray-900 outline-none focus:border-gray-500"
                placeholder="Task title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                autoFocus
              />
              <textarea
                className="w-full rounded-md border border-gray-300 px-2 py-1 text-gray-900 outline-none focus:border-gray-500"
                placeholder="Optional description"
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
              <div className="mt-3 flex justify-end gap-2">
                <button
                  type="button"
                  className="rounded-md px-3 py-1 text-xs font-medium text-gray-600 hover:bg-gray-100"
                  onClick={onClose}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-md bg-gray-900 px-3 py-1 text-xs font-medium text-white hover:bg-black"
                >
                  Save
                </button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
