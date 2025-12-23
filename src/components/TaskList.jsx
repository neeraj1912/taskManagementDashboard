import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchTasks, selectVisibleTasks } from "../features/tasksSlice.js";
import TaskItem from "./TaskItem.jsx";

const TaskList = () => {
  const dispatch = useDispatch();
  const tasks = useSelector(selectVisibleTasks);
  const status = useSelector((state) => state.tasks.status);
  const error = useSelector((state) => state.tasks.error);

  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchTasks());
    }
  }, [dispatch, status]);

  if (status === "loading" && tasks.length === 0) {
    return <p className="text-sm text-gray-500">Loading tasks...</p>;
  }

  if (status === "failed") {
    return (
      <p className="text-sm text-red-600">
        Failed to load tasks: {error}
      </p>
    );
  }

  if (tasks.length === 0) {
    return (
      <p className="text-sm text-gray-500">
        No tasks found. Add a new task or adjust filters/search.
      </p>
    );
  }

  return (
    <div className="space-y-2 max-h-[420px] overflow-y-auto mt-2">
      {tasks.map((task) => (
        <TaskItem task={task} key={task.id} />
      ))}
    </div>
  );
};

export default TaskList;