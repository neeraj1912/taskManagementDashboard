import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { setFilter } from "../features/tasksSlice.js";

const FILTERS = ["All", "Completed", "Pending"];

const Filters = () => {
  const dispatch = useDispatch();
  const activeFilter = useSelector((state) => state.tasks.filter);

  return (
    <div className="flex flex-wrap gap-2">
      {FILTERS.map((filter) => (
        <button
          key={filter}
          onClick={() => dispatch(setFilter(filter))}
          className={`px-3 py-1 rounded-full text-xs font-medium border ${
            activeFilter === filter
              ? "bg-blue-600 text-white border-blue-600"
              : "border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-800"
          }`}
        >
          {filter}
        </button>
      ))}
    </div>
  );
};

export default Filters;