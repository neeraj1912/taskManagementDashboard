
import React from "react";

const Layout = ({ children }) => {
  return (
    <div className="min-h-full bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-gray-100">
      <div className="max-w-3xl mx-auto px-4 py-6">
        {children}
      </div>
    </div>
  );
};

export default Layout;