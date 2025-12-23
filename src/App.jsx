import React from "react";
import Layout from "./components/Layout.jsx";
import ThemeToggle from "./components/ThemeToggle.jsx";
import TaskForm from "./components/TaskForm.jsx";
import Filters from "./components/Filters.jsx";
import SearchBar from "./components/SearchBar.jsx";
import TaskList from "./components/TaskList.jsx";

const App = () => {
  return (
    <Layout>
      <header className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-6">
        <div>
          <h1 className="text-2xl font-bold mb-1">
            Task Management Dashboard
          </h1>
          <p className="text-xs text-gray-600 dark:text-gray-400">
            Manage tasks: add, edit, delete, filter, search, and toggle status.
          </p>
        </div>
        <ThemeToggle />
      </header>

      <section className="mb-4">
        <TaskForm />
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 mb-2">
          <Filters />
          <SearchBar />
        </div>
      </section>

      <section>
        <TaskList />
      </section>
    </Layout>
  );
};

export default App;