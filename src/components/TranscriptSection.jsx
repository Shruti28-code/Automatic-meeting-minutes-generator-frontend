import React from "react";
export default function TranscriptSection({ transcript }) {
    if (!transcript) return null;

    return (
        <div className="bg-slate-950 border border-slate-800 rounded-2xl p-6 space-y-3">
            <h2 className="text-xl font-semibold text-indigo-400">
                Transcript
            </h2>
            <p className="text-slate-300 leading-relaxed">
                {transcript}
            </p>
        </div>
    );
}