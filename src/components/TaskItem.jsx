import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { deleteTask, updateTask } from "../features/tasksSlice.js";

const TaskItem = ({ task }) => {
  const dispatch = useDispatch();
  const [isEditing, setIsEditing] = useState(false);
  const [draftTitle, setDraftTitle] = useState(task.title);

  const handleToggleStatus = () => {
    const newStatus = task.status === "Completed" ? "Pending" : "Completed";
    dispatch(updateTask({ id: task.id, updates: { status: newStatus } }));
  };

  const handleDelete = () => {
    dispatch(deleteTask(task.id));
  };

  const handleSave = () => {
    const trimmed = draftTitle.trim();
    if (!trimmed || trimmed === task.title) {
      setIsEditing(false);
      setDraftTitle(task.title);
      return;
    }
    dispatch(updateTask({ id: task.id, updates: { title: trimmed } }));
    setIsEditing(false);
  };

  const handleCancel = () => {
    setIsEditing(false);
    setDraftTitle(task.title);
  };

  return (
    <div className="flex items-start justify-between gap-3 p-3 rounded-md bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
      <div className="flex-1">
        {isEditing ? (
          <input
            className="w-full px-2 py-1 rounded-md border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-sm"
            value={draftTitle}
            onChange={(e) => setDraftTitle(e.target.value)}
            autoFocus
          />
        ) : (
          <p
            className={`text-sm ${
              task.status === "Completed" ? "line-through text-gray-400" : ""
            }`}
          >
            {task.title}
          </p>
        )}
        <span
          className={`inline-block mt-1 px-2 py-0.5 rounded-full text-[11px] font-semibold ${
            task.status === "Completed"
              ? "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-200"
              : "bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-200"
          }`}
        >
          {task.status}
        </span>
      </div>

      <div className="flex flex-col sm:flex-row gap-1 sm:gap-2">
        {isEditing ? (
          <>
            <button
              onClick={handleSave}
              className="px-2 py-1 rounded-md bg-blue-600 text-white text-xs hover:bg-blue-700"
            >
              Save
            </button>
            <button
              onClick={handleCancel}
              className="px-2 py-1 rounded-md bg-gray-200 dark:bg-gray-700 text-xs hover:bg-gray-300 dark:hover:bg-gray-600"
            >
              Cancel
            </button>
          </>
        ) : (
          <>
            <button
              onClick={() => setIsEditing(true)}
              className="px-2 py-1 rounded-md bg-gray-200 dark:bg-gray-700 text-xs hover:bg-gray-300 dark:hover:bg-gray-600"
            >
              Edit
            </button>
            <button
              onClick={handleToggleStatus}
              className="px-2 py-1 rounded-md bg-indigo-500 text-white text-xs hover:bg-indigo-600"
            >
              {task.status === "Completed" ? "Mark Pending" : "Mark Complete"}
            </button>
            <button
              onClick={handleDelete}
              className="px-2 py-1 rounded-md bg-red-500 text-white text-xs hover:bg-red-600"
            >
              Delete
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default TaskItem;