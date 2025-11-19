import React from "react";
export const Spinner = () => {
  return (
    <div className="flex justify-center items-center mt-10">
      <div className="flex space-x-2">
        <div className="w-4 h-4 bg-blue-600 rounded-full animate-bounce"></div>
        <div className="w-4 h-4 bg-blue-600 rounded-full animate-bounce delay-150"></div>
        <div className="w-4 h-4 bg-blue-600 rounded-full animate-bounce delay-300"></div>
      </div>
    </div>
  );
};
