import { useState } from "react";
const API_BASE = "http://127.0.0.1:8000";

export default function Choose() {
  const [file, setFile] = useState(null);
  const [status, setStatus] = useState("");
  const [result, setResult] = useState(null);

  const handleFileUpload = (e) => {
    setFile(e.target.files[0] || null);
    setResult(null);
    setStatus("");
  };

  const handlePredict = async () => {
    if (!file) return alert("Upload an image first");
    setStatus("Processing...");
    const fd = new FormData();
    fd.append("file", file);
    try {
      const r = await fetch(`${API_BASE}/predict`, { method: "POST", body: fd });
      // if (!r.ok) throw new Error(`HTTP ${r.status}`);
      const json = await r.json();
      setResult(json);
      setStatus("Done!");
    } catch (e) {
      setStatus("Error: " + e.message);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-900 text-white">
      <div className="w-full max-w-xl p-6">
        <h1 className="text-3xl font-bold mb-6">YOLO Detection + Severity</h1>

        <input type="file" accept="image/*" onChange={handleFileUpload} className="mb-4" />
        <button onClick={handlePredict} className="px-6 py-2 bg-purple-600 rounded hover:bg-purple-700 disabled:opacity-60" disabled={!file || status==="Processing..."}>
          Predict
        </button>
        <p className="mt-3">{status}</p>

        {file && (
          <>
            <p className="mt-4 text-sm text-gray-300">Input:</p>
            <img src={URL.createObjectURL(file)} alt="input" className="max-w-full rounded border border-gray-700" />
          </>
        )}

        {result && (
          <div className="mt-6 space-y-3">
            <p><b>Severity:</b> {result.severity} <span className="opacity-70">(score {result.score})</span></p>
            <pre className="bg-black/30 rounded p-3 overflow-auto text-sm">
              {JSON.stringify(result.details, null, 2)}
            </pre>
            <img src={result.image_b64} alt="annotated" className="max-w-full rounded border border-gray-700" />
          </div>
        )}
      </div>
    </div>
  );
}
