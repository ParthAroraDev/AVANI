import React, { useState } from 'react';
import { FileCode, Copy, Check, Terminal, FolderTree, BookOpen, Download } from 'lucide-react';
import { AVANI_FILES, CodeFile } from '../data/pythonCode';

export const PythonProjectExplorer: React.FC = () => {
  const [selectedFile, setSelectedFile] = useState<CodeFile>(AVANI_FILES[0]);
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(selectedFile.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div>
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
          Local Python + Streamlit Project
        </div>
        <h1 className="text-2xl font-bold text-slate-900 tracking-tight mt-1.5 flex items-center gap-2">
          <Terminal className="w-6 h-6 text-emerald-600" />
          AVANI Python Codebase & Local Run Guide
        </h1>
        <p className="text-sm text-slate-500 mt-0.5">
          The complete runnable Python + Streamlit project created in <code>/AVANI</code>.
        </p>
      </div>

      {/* Terminal Quickstart Card */}
      <div className="bg-slate-950 text-slate-100 rounded-2xl p-5 font-mono text-xs shadow-xl border border-slate-800">
        <div className="flex items-center justify-between text-slate-400 pb-3 border-b border-slate-800 mb-3">
          <span className="flex items-center gap-2 font-bold text-emerald-400">
            <Terminal className="w-4 h-4" /> Run Locally via Command Line:
          </span>
          <span className="text-[11px] text-slate-500">Python 3.9+</span>
        </div>
        <div className="space-y-2 text-slate-300">
          <div><span className="text-slate-500"># 1. Navigate to the AVANI folder</span></div>
          <div className="text-emerald-300 font-bold bg-slate-900 p-2 rounded-lg border border-slate-800">
            cd AVANI
          </div>
          <div><span className="text-slate-500"># 2. Install dependencies</span></div>
          <div className="text-emerald-300 font-bold bg-slate-900 p-2 rounded-lg border border-slate-800">
            pip install -r requirements.txt
          </div>
          <div><span className="text-slate-500"># 3. Launch Streamlit</span></div>
          <div className="text-emerald-300 font-bold bg-slate-900 p-2 rounded-lg border border-slate-800">
            python -m streamlit run app.py
          </div>
        </div>
      </div>

      {/* File Explorer and Code Viewer */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col md:flex-row min-h-[500px]">
        {/* File Tree Sidebar */}
        <div className="w-full md:w-64 bg-slate-50 border-r border-slate-200 p-4 shrink-0 space-y-2">
          <div className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5 mb-2">
            <FolderTree className="w-4 h-4 text-sky-600" />
            AVANI File Tree
          </div>
          <div className="space-y-1">
            {AVANI_FILES.map((file) => {
              const isSelected = selectedFile.path === file.path;
              return (
                <button
                  key={file.path}
                  onClick={() => setSelectedFile(file)}
                  className={`w-full text-left px-3 py-2 rounded-xl text-xs font-medium transition flex items-center gap-2 ${
                    isSelected
                      ? 'bg-sky-600 text-white font-bold shadow-sm'
                      : 'text-slate-700 hover:bg-slate-200/70'
                  }`}
                >
                  <FileCode className={`w-3.5 h-3.5 ${isSelected ? 'text-white' : 'text-slate-500'}`} />
                  <span className="truncate">{file.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Code Content Area */}
        <div className="flex-1 flex flex-col bg-slate-900 text-slate-100 overflow-hidden">
          <div className="p-4 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
            <div>
              <div className="font-mono text-xs text-sky-400 font-bold">{selectedFile.path}</div>
              <div className="text-[11px] text-slate-400 mt-0.5">{selectedFile.description}</div>
            </div>
            <button
              onClick={handleCopy}
              className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 flex items-center gap-1.5 transition border border-slate-700"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied' : 'Copy Code'}</span>
            </button>
          </div>

          <pre className="p-4 overflow-x-auto text-xs font-mono text-slate-300 flex-1 leading-relaxed whitespace-pre-wrap">
            {selectedFile.code}
          </pre>
        </div>
      </div>
    </div>
  );
};
