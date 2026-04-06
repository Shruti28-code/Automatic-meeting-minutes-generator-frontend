import React from "react";
import { useRef } from "react";
import Button from "./ui/Button";

export default function UploadSection({ file, setFile, onGenerate }) {
    const inputRef = useRef();

    const handleFileChange = (e) => {
        setFile(e.target.files[0]);
    };

    return (
        <div className="space-y-4">
            <div
                className="border-2 border-dashed border-slate-700 rounded-2xl p-8 text-center cursor-pointer hover:border-indigo-500 transition"
                onClick={() => inputRef.current.click()}
            >
                <input
                    type="file"
                    accept="audio/*"
                    ref={inputRef}
                    onChange={handleFileChange}
                    className="hidden"
                />

                <p className="text-slate-300">
                    {file ? file.name : "Click to upload audio (.mp3, .wav)"}
                </p>
            </div>

            <Button
                className="w-full"
                disabled={!file}
                onClick={onGenerate}
            >
                Generate Summary
            </Button>
        </div>
    );
}