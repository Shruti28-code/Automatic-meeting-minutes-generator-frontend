// // import React from "react";
// // import { useState } from "react";

// // export default function TranscribePage() {

// //     const [file, setFile] = useState(null);
// //     const [transcript, setTranscript] = useState("");
// //     const [loading, setLoading] = useState(false);

// //     const handleUpload = async () => {

// //         if (!file) {
// //             alert("Please upload an audio file");
// //             return;
// //         }

// //         setLoading(true);

// //         const formData = new FormData();
// //         formData.append("audio", file);

// //         try {

// //             const response = await fetch("http://127.0.0.1:5000/transcribe", {
// //                 method: "POST",
// //                 body: formData
// //             });

// //             const data = await response.json();

// //             setTranscript(data.transcript);

// //         } catch (error) {
// //             console.error(error);
// //             alert("Server error");

// //         }

// //         setLoading(false);
// //     };

// //     return (

// //         <div className="min-h-screen bg-slate-950 flex items-center justify-center text-white p-6">

// //             <div className="bg-slate-900 p-8 rounded-2xl w-full max-w-2xl space-y-6">

// //                 <h1 className="text-3xl font-bold text-center">
// //                     Audio → Text Transcription
// //                 </h1>

// //                 <input
// //                     type="file"
// //                     accept="audio/*"
// //                     onChange={(e) => setFile(e.target.files[0])}
// //                     className="w-full"
// //                 />

// //                 <button
// //                     onClick={handleUpload}
// //                     className="w-full bg-sky-500 hover:bg-sky-400 p-3 rounded-xl font-semibold"
// //                 >
// //                     {loading ? "Transcribing..." : "Convert Audio to Text"}
// //                 </button>

// //                 {transcript && (

// //                     <div className="bg-slate-800 p-5 rounded-xl">

// //                         <h2 className="text-xl font-semibold mb-3">
// //                             Transcript
// //                         </h2>

// //                         <p className="text-slate-300 whitespace-pre-wrap">
// //                             {transcript}
// //                         </p>

// //                     </div>

// //                 )}

// //             </div>

// //         </div>
// //     );
// // }

// import React, { useState } from "react";

// export default function Dashboard() {

//     const [file, setFile] = useState(null);
//     const [transcript, setTranscript] = useState("");
//     const [summary, setSummary] = useState("");
//     const [loading, setLoading] = useState(false);

//     const handleTranscribe = async () => {

//         if (!file) {
//             alert("Upload audio file first");
//             return;
//         }

//         setLoading(true);

//         const formData = new FormData();
//         formData.append("audio", file);

//         const response = await fetch("http://127.0.0.1:5000/transcribe", {
//             method: "POST",
//             body: formData
//         });

//         const data = await response.json();

//         setTranscript(data.transcript);
//         setLoading(false);
//     };


//     const handleSummarize = async () => {

//         if (!transcript) {
//             alert("Generate transcript first");
//             return;
//         }

//         setLoading(true);

//         const response = await fetch("http://127.0.0.1:5000/summarize", {
//             method: "POST",
//             headers: {
//                 "Content-Type": "application/json"
//             },
//             body: JSON.stringify({
//                 transcript: transcript
//             })
//         });

//         const data = await response.json();

//         setSummary(data.summary);
//         setLoading(false);
//     };


//     return (

//         <div className="min-h-screen bg-slate-950 flex items-center justify-center text-white p-6">

//             <div className="bg-slate-900 p-8 rounded-2xl w-full max-w-3xl space-y-6">

//                 <h1 className="text-3xl font-bold text-center">
//                     AI Meeting Intelligence
//                 </h1>

//                 <input
//                     type="file"
//                     accept="audio/*"
//                     onChange={(e) => setFile(e.target.files[0])}
//                     className="w-full"
//                 />

//                 <div className="flex gap-4">

//                     <button
//                         onClick={handleTranscribe}
//                         className="flex-1 bg-blue-500 hover:bg-blue-400 p-3 rounded-xl"
//                     >
//                         {loading ? "Processing..." : "Transcribe"}
//                     </button>

//                     <button
//                         onClick={handleSummarize}
//                         className="flex-1 bg-green-500 hover:bg-green-400 p-3 rounded-xl"
//                     >
//                         Generate Summary
//                     </button>

//                 </div>

//                 {transcript && (
//                     <div className="bg-slate-800 p-5 rounded-xl">
//                         <h2 className="text-xl font-semibold mb-3">
//                             Transcript
//                         </h2>
//                         <p className="text-slate-300 whitespace-pre-wrap">
//                             {transcript}
//                         </p>
//                     </div>
//                 )}

//                 {summary && (
//                     <div className="bg-slate-800 p-5 rounded-xl">
//                         <h2 className="text-xl font-semibold mb-3">
//                             Summary
//                         </h2>
//                         <p className="text-slate-300 whitespace-pre-wrap">
//                             {summary}
//                         </p>
//                     </div>
//                 )}

//             </div>

//         </div>
//     );
// }

import React, { useState, useRef } from "react";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Mono:wght@300;400;500&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --bg: #080c14;
    --surface: #0d1420;
    --surface2: #111a2b;
    --border: rgba(99,179,237,0.12);
    --border-hover: rgba(99,179,237,0.3);
    --accent: #38bdf8;
    --accent2: #818cf8;
    --green: #34d399;
    --red: #f87171;
    --text: #e2e8f0;
    --muted: #64748b;
    --card-glow: 0 0 40px rgba(56,189,248,0.06);
  }

  body { background: var(--bg); font-family: 'Syne', sans-serif; color: var(--text); }

  .app {
    min-height: 100vh;
    background: var(--bg);
    background-image:
      radial-gradient(ellipse 80% 50% at 20% -10%, rgba(56,189,248,0.07) 0%, transparent 60%),
      radial-gradient(ellipse 60% 40% at 80% 100%, rgba(129,140,248,0.06) 0%, transparent 60%);
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 48px 20px 80px;
  }

  /* HEADER */
  .header {
    text-align: center;
    margin-bottom: 48px;
  }
  .header-badge {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    background: rgba(56,189,248,0.08);
    border: 1px solid rgba(56,189,248,0.2);
    border-radius: 100px;
    padding: 4px 14px;
    font-family: 'DM Mono', monospace;
    font-size: 11px;
    color: var(--accent);
    letter-spacing: 0.08em;
    text-transform: uppercase;
    margin-bottom: 20px;
  }
  .dot { width:6px; height:6px; border-radius:50%; background:var(--accent); animation: pulse 2s infinite; }
  @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.3} }

  h1 {
    font-size: clamp(2rem, 5vw, 3.2rem);
    font-weight: 800;
    letter-spacing: -0.03em;
    background: linear-gradient(135deg, #e2e8f0 0%, var(--accent) 50%, var(--accent2) 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    line-height: 1.1;
  }
  .subtitle {
    margin-top: 12px;
    color: var(--muted);
    font-family: 'DM Mono', monospace;
    font-size: 13px;
    letter-spacing: 0.04em;
  }

  /* MAIN CARD */
  .card {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 24px;
    padding: 32px;
    width: 100%;
    max-width: 760px;
    box-shadow: var(--card-glow);
    display: flex;
    flex-direction: column;
    gap: 24px;
  }

  /* UPLOAD ZONE */
  .upload-zone {
    border: 2px dashed var(--border);
    border-radius: 16px;
    padding: 32px 24px;
    text-align: center;
    cursor: pointer;
    transition: all 0.25s ease;
    background: rgba(255,255,255,0.01);
    position: relative;
    overflow: hidden;
  }
  .upload-zone:hover, .upload-zone.drag-over {
    border-color: var(--accent);
    background: rgba(56,189,248,0.04);
  }
  .upload-zone input[type=file] {
    position: absolute; inset: 0; opacity: 0; cursor: pointer; width: 100%; height: 100%;
  }
  .upload-icon {
    width: 48px; height: 48px; margin: 0 auto 12px;
    background: rgba(56,189,248,0.1);
    border-radius: 14px;
    display: flex; align-items: center; justify-content: center;
    font-size: 22px;
  }
  .upload-label { font-size: 15px; font-weight: 600; color: var(--text); }
  .upload-sub { font-size: 12px; color: var(--muted); margin-top: 4px; font-family: 'DM Mono', monospace; }

  /* FILE INFO */
  .file-info {
    display: flex;
    align-items: center;
    gap: 12px;
    background: rgba(52,211,153,0.06);
    border: 1px solid rgba(52,211,153,0.2);
    border-radius: 12px;
    padding: 12px 16px;
    animation: slideIn 0.3s ease;
  }
  @keyframes slideIn { from { opacity:0; transform:translateY(-6px); } to { opacity:1; transform:translateY(0); } }
  .file-icon { font-size: 20px; }
  .file-details { flex: 1; min-width: 0; }
  .file-name { font-size: 13px; font-weight: 600; color: var(--green); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .file-size { font-size: 11px; color: var(--muted); font-family: 'DM Mono', monospace; margin-top: 2px; }
  .clear-file { background: none; border: none; color: var(--muted); cursor: pointer; font-size: 18px; padding: 4px; border-radius: 6px; transition: color 0.2s; }
  .clear-file:hover { color: var(--red); }

  /* BUTTONS */
  .btn-row { display: flex; gap: 12px; }

  .btn {
    flex: 1;
    padding: 14px 20px;
    border-radius: 14px;
    border: none;
    font-family: 'Syne', sans-serif;
    font-weight: 700;
    font-size: 14px;
    letter-spacing: 0.02em;
    cursor: pointer;
    transition: all 0.2s ease;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    position: relative;
    overflow: hidden;
  }
  .btn:disabled { opacity: 0.4; cursor: not-allowed; }
  .btn::after {
    content: '';
    position: absolute;
    inset: 0;
    background: rgba(255,255,255,0);
    transition: background 0.2s;
  }
  .btn:not(:disabled):hover::after { background: rgba(255,255,255,0.06); }
  .btn:not(:disabled):active::after { background: rgba(255,255,255,0.12); }

  .btn-primary {
    background: linear-gradient(135deg, #0ea5e9, #38bdf8);
    color: #fff;
    box-shadow: 0 4px 20px rgba(14,165,233,0.3);
  }
  .btn-secondary {
    background: linear-gradient(135deg, #059669, #34d399);
    color: #fff;
    box-shadow: 0 4px 20px rgba(5,150,105,0.3);
  }
  .btn-ghost {
    background: var(--surface2);
    border: 1px solid var(--border);
    color: var(--muted);
    flex: none;
    padding: 14px 18px;
  }
  .btn-ghost:hover { border-color: var(--border-hover); color: var(--text); }

  /* SPINNER */
  .spinner {
    width: 16px; height: 16px;
    border: 2px solid rgba(255,255,255,0.3);
    border-top-color: #fff;
    border-radius: 50%;
    animation: spin 0.7s linear infinite;
    flex-shrink: 0;
  }
  @keyframes spin { to { transform: rotate(360deg); } }

  /* STATUS BAR */
  .status-bar {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 10px 14px;
    background: rgba(56,189,248,0.06);
    border: 1px solid rgba(56,189,248,0.15);
    border-radius: 10px;
    font-family: 'DM Mono', monospace;
    font-size: 12px;
    color: var(--accent);
    animation: slideIn 0.3s ease;
  }

  /* OUTPUT SECTION */
  .output-section {
    background: var(--surface2);
    border: 1px solid var(--border);
    border-radius: 16px;
    overflow: hidden;
    animation: slideIn 0.4s ease;
  }
  .output-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 14px 18px;
    border-bottom: 1px solid var(--border);
    background: rgba(255,255,255,0.015);
  }
  .output-title {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 13px;
    font-weight: 700;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: var(--muted);
  }
  .output-title span { font-size: 15px; }
  .output-actions { display: flex; gap: 6px; }
  .icon-btn {
    background: none;
    border: 1px solid var(--border);
    color: var(--muted);
    border-radius: 8px;
    padding: 5px 10px;
    font-size: 12px;
    cursor: pointer;
    font-family: 'DM Mono', monospace;
    display: flex; align-items: center; gap: 5px;
    transition: all 0.2s;
  }
  .icon-btn:hover { border-color: var(--border-hover); color: var(--text); background: rgba(255,255,255,0.04); }
  .icon-btn.copied { border-color: var(--green); color: var(--green); }

  .output-body { padding: 18px; }
  .output-text {
    font-family: 'DM Mono', monospace;
    font-size: 13px;
    line-height: 1.8;
    color: #cbd5e1;
    white-space: pre-wrap;
    max-height: 300px;
    overflow-y: auto;
  }
  .output-text::-webkit-scrollbar { width: 4px; }
  .output-text::-webkit-scrollbar-track { background: transparent; }
  .output-text::-webkit-scrollbar-thumb { background: var(--border); border-radius: 2px; }

  .output-footer {
    display: flex;
    gap: 16px;
    padding: 10px 18px;
    border-top: 1px solid var(--border);
    background: rgba(255,255,255,0.01);
  }
  .stat {
    font-family: 'DM Mono', monospace;
    font-size: 11px;
    color: var(--muted);
  }
  .stat strong { color: var(--accent); }

  /* DIVIDER */
  .divider {
    height: 1px;
    background: var(--border);
  }
`;

function formatBytes(bytes) {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1048576) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / 1048576).toFixed(1)} MB`;
}

function OutputBlock({ title, icon, content, onCopy, copied, onDownload, accentColor }) {
    const words = content.trim().split(/\s+/).filter(Boolean).length;
    const chars = content.length;

    return (
        <div className="output-section">
            <div className="output-header">
                <div className="output-title">
                    <span>{icon}</span> {title}
                </div>
                <div className="output-actions">
                    {onDownload && (
                        <button className="icon-btn" onClick={onDownload} title="Download as .txt">
                            ↓ Download
                        </button>
                    )}
                    <button className={`icon-btn ${copied ? "copied" : ""}`} onClick={onCopy}>
                        {copied ? "✓ Copied" : "⎘ Copy"}
                    </button>
                </div>
            </div>
            <div className="output-body">
                <div className="output-text">{content}</div>
            </div>
            <div className="output-footer">
                <span className="stat"><strong>{words}</strong> words</span>
                <span className="stat"><strong>{chars}</strong> chars</span>
            </div>
        </div>
    );
}

export default function Dashboard() {
    const [file, setFile] = useState(null);
    const [transcript, setTranscript] = useState("");
    const [summary, setSummary] = useState("");
    const [loading, setLoading] = useState(false);
    const [status, setStatus] = useState("");
    const [copiedTranscript, setCopiedTranscript] = useState(false);
    const [copiedSummary, setCopiedSummary] = useState(false);
    const [dragOver, setDragOver] = useState(false);
    const fileInputRef = useRef(null);

    const handleFileChange = (f) => {
        if (f && f.type.startsWith("audio/")) {
            setFile(f);
            setTranscript("");
            setSummary("");
            setStatus("");
        } else if (f) {
            alert("Please upload a valid audio file.");
        }
    };

    const handleTranscribe = async () => {
        if (!file) { alert("Upload an audio file first"); return; }
        setLoading(true);
        setStatus("Transcribing audio…");
        try {
            const formData = new FormData();
            formData.append("audio", file);
            const response = await fetch("http://127.0.0.1:5000/transcribe", {
                method: "POST",
                body: formData,
            });
            if (!response.ok) throw new Error(`Server error: ${response.status}`);
            const data = await response.json();
            setTranscript(data.transcript);
            setSummary("");
            setStatus("Transcription complete");
        } catch (err) {
            console.error(err);
            alert("Transcription failed: " + err.message);
            setStatus("");
        }
        setLoading(false);
    };

    const handleSummarize = async () => {
        if (!transcript) { alert("Generate a transcript first"); return; }
        setLoading(true);
        setStatus("Generating summary…");
        try {
            const response = await fetch("http://127.0.0.1:5000/summarize", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ transcript }),
            });
            const data = await response.json();
            if (!response.ok) {
                // Show the exact Python error from Flask
                throw new Error(data.error + (data.detail ? "\n\n" + data.detail : ""));
            }
            setSummary(data.summary);
            setStatus("Summary ready");
        } catch (err) {
            console.error(err);
            alert("Summarization failed:\n\n" + err.message);
            setStatus("");
        }
        setLoading(false);
    };

    const handleReset = () => {
        setFile(null);
        setTranscript("");
        setSummary("");
        setStatus("");
        if (fileInputRef.current) fileInputRef.current.value = "";
    };

    const copyText = (text, setCopied) => {
        navigator.clipboard.writeText(text).then(() => {
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        });
    };

    const downloadTxt = (text, filename) => {
        const blob = new Blob([text], { type: "text/plain" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = filename;
        a.click();
        URL.revokeObjectURL(url);
    };

    return (
        <>
            <style>{styles}</style>
            <div className="app">
                <div className="header">
                    <div className="header-badge">
                        <div className="dot" />
                        AI Powered
                    </div>
                    <h1>Meeting Intelligence</h1>
                    <p className="subtitle">Transcribe audio · Generate summaries · Extract insights</p>
                </div>

                <div className="card">
                    {/* UPLOAD */}
                    {!file ? (
                        <div
                            className={`upload-zone ${dragOver ? "drag-over" : ""}`}
                            onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
                            onDragLeave={() => setDragOver(false)}
                            onDrop={(e) => { e.preventDefault(); setDragOver(false); handleFileChange(e.dataTransfer.files[0]); }}
                        >
                            <input
                                ref={fileInputRef}
                                type="file"
                                accept="audio/*"
                                onChange={(e) => handleFileChange(e.target.files[0])}
                            />
                            <div className="upload-icon">🎙️</div>
                            <div className="upload-label">Drop audio file or click to browse</div>
                            <div className="upload-sub">MP3 · WAV · M4A · OGG · FLAC</div>
                        </div>
                    ) : (
                        <div className="file-info">
                            <div className="file-icon">🎵</div>
                            <div className="file-details">
                                <div className="file-name">{file.name}</div>
                                <div className="file-size">{formatBytes(file.size)}</div>
                            </div>
                            <button className="clear-file" onClick={handleReset} title="Remove file">✕</button>
                        </div>
                    )}

                    {/* STATUS */}
                    {loading && status && (
                        <div className="status-bar">
                            <div className="spinner" />
                            {status}
                        </div>
                    )}

                    {/* ACTIONS */}
                    <div className="btn-row">
                        <button
                            className="btn btn-primary"
                            onClick={handleTranscribe}
                            disabled={loading || !file}
                        >
                            {loading && status.includes("Transcrib") ? <><div className="spinner" /> Transcribing…</> : <>🎙 Transcribe</>}
                        </button>
                        <button
                            className="btn btn-secondary"
                            onClick={handleSummarize}
                            disabled={loading || !transcript}
                        >
                            {loading && status.includes("summary") ? <><div className="spinner" /> Summarizing…</> : <>✦ Summarize</>}
                        </button>
                        {(transcript || summary) && (
                            <button className="btn btn-ghost" onClick={handleReset} title="Start over">
                                ↺
                            </button>
                        )}
                    </div>

                    {/* TRANSCRIPT */}
                    {transcript && (
                        <>
                            <div className="divider" />
                            <OutputBlock
                                title="Transcript"
                                icon="📝"
                                content={transcript}
                                copied={copiedTranscript}
                                onCopy={() => copyText(transcript, setCopiedTranscript)}
                                onDownload={() => downloadTxt(transcript, "transcript.txt")}
                            />
                        </>
                    )}

                    {/* SUMMARY */}
                    {summary && (
                        <>
                            <div className="divider" />
                            <OutputBlock
                                title="Summary"
                                icon="✦"
                                content={summary}
                                copied={copiedSummary}
                                onCopy={() => copyText(summary, setCopiedSummary)}
                                onDownload={() => downloadTxt(summary, "summary.txt")}
                            />
                        </>
                    )}
                </div>
            </div>
        </>
    );
}