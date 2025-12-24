'use client';

import { useState } from 'react';
import { Upload, FileCode, Loader2, Sparkles } from 'lucide-react';

interface CodeUploadProps {
  onMigrate: (code: string, file?: File) => void;
  isLoading: boolean;
}

export default function CodeUpload({ onMigrate, isLoading }: CodeUploadProps) {
  const [code, setCode] = useState('');
  const [activeTab, setActiveTab] = useState<'paste' | 'upload'>('paste');

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const content = event.target?.result as string;
        setCode(content);
      };
      reader.readAsText(file);
    }
  };

  const handleSubmit = () => {
    if (code.trim()) {
      onMigrate(code);
    }
  };

  return (
    <div className="w-full max-w-5xl mx-auto">
      <div className="bg-white rounded-2xl shadow-2xl overflow-hidden border border-gray-200">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-6 text-white">
          <h2 className="text-2xl font-bold mb-2">Java Code Migration</h2>
          <p className="text-blue-100">
            Upload or paste your Java 8 code below
          </p>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-gray-200 bg-gray-50">
          <button
            onClick={() => setActiveTab('paste')}
            className={`flex-1 px-6 py-4 font-medium transition-all ${
              activeTab === 'paste'
                ? 'bg-white text-blue-600 border-b-2 border-blue-600'
                : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
            }`}
          >
            <FileCode className="inline mr-2" size={20} />
            Paste Code
          </button>
          <button
            onClick={() => setActiveTab('upload')}
            className={`flex-1 px-6 py-4 font-medium transition-all ${
              activeTab === 'upload'
                ? 'bg-white text-blue-600 border-b-2 border-blue-600'
                : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
            }`}
          >
            <Upload className="inline mr-2" size={20} />
            Upload File
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          {activeTab === 'paste' ? (
            <div>
              <textarea
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="Paste your Java 8 code here...

Example:
public class Example {
    public void process() {
        List<String> list = new ArrayList<>();
        // Your code here...
    }
}"
                className="w-full h-96 p-4 border-2 border-gray-300 rounded-xl font-mono text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                disabled={isLoading}
              />
              {code && (
                <div className="mt-3 text-sm text-gray-600">
                  {code.split('\n').length} lines • {code.length} characters
                </div>
              )}
            </div>
          ) : (
            <div>
              <label className="flex flex-col items-center justify-center h-96 border-2 border-dashed border-gray-300 rounded-xl cursor-pointer hover:border-blue-500 hover:bg-blue-50 transition-all">
                <Upload size={64} className="text-gray-400 mb-4" />
                <span className="text-lg font-medium text-gray-700 mb-2">
                  Click to upload .java file
                </span>
                <span className="text-sm text-gray-500">or drag and drop</span>
                <input
                  type="file"
                  accept=".java"
                  onChange={handleFileUpload}
                  className="hidden"
                  disabled={isLoading}
                />
              </label>
              {code && (
                <div className="mt-4 p-4 bg-gradient-to-r from-green-50 to-blue-50 rounded-xl border border-green-200">
                  <p className="text-sm font-medium text-gray-700 mb-2">
                    ✓ File loaded successfully
                  </p>
                  <pre className="text-xs bg-white p-3 rounded-lg border overflow-auto max-h-32 font-mono">
                    {code.slice(0, 300)}...
                  </pre>
                  <p className="mt-2 text-sm text-gray-600">
                    {code.split('\n').length} lines • {code.length} characters
                  </p>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Submit Button */}
        <div className="p-6 bg-gray-50 border-t border-gray-200">
          <button
            onClick={handleSubmit}
            disabled={!code.trim() || isLoading}
            className="w-full py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold text-lg rounded-xl hover:from-blue-700 hover:to-purple-700 disabled:from-gray-300 disabled:to-gray-400 disabled:cursor-not-allowed transition-all shadow-lg hover:shadow-xl flex items-center justify-center"
          >
            {isLoading ? (
              <>
                <Loader2 className="animate-spin mr-3" size={24} />
                Migrating with AI...
              </>
            ) : (
              <>
                <Sparkles className="mr-3" size={24} />
                Migrate to Java 21
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}