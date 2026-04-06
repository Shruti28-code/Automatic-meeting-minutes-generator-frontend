import React from "react";
export default function Progress({ value }) {
    return (
        <div className="w-full bg-slate-800 h-3 rounded-full overflow-hidden">
            <div
                className="bg-indigo-500 h-full transition-all duration-500"
                style={{ width: `${value}%` }}
            />
        </div>
    );
}