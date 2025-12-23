import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { setSearch } from "../features/tasksSlice.js";

const SearchBar = () => {
  const dispatch = useDispatch();
  const search = useSelector((state) => state.tasks.search);

  return (
    <input
      type="text"
      placeholder="Search tasks..."
      value={search}
      onChange={(e) => dispatch(setSearch(e.target.value))}
      className="w-full sm:w-64 px-3 py-2 rounded-md border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
    />
  );
};

export default SearchBar;