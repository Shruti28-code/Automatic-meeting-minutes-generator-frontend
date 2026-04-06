import React from "react";
export default function Button({ children, className = "", ...props }) {
    return (
        <button
            className={`px-5 py-3 rounded-xl font-medium bg-indigo-600 hover:bg-indigo-700 transition duration-200 disabled:opacity-50 disabled:cursor-not-allowed ${className}`}
            {...props}
        >
            {children}
        </button>
    );
}