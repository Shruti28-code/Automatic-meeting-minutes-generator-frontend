import React from "react";
import Button from "./ui/Button";

export default function SummarySection({ summary }) {
    if (!summary) return null;

    return (
        <div className="bg-slate-950 border border-slate-800 rounded-2xl p-6 space-y-4">
            <h2 className="text-xl font-semibold text-green-400">
                AI Generated Summary
            </h2>

            <pre className="text-slate-300 whitespace-pre-wrap">
                {summary}
            </pre>

            <div className="flex gap-4 flex-wrap">
                <Button>Download PDF</Button>
                <Button className="bg-slate-700 hover:bg-slate-600">
                    Download DOCX
                </Button>
                <Button className="bg-slate-700 hover:bg-slate-600">
                    Download TXT
                </Button>
            </div>
        </div>
    );
}