'use client';

import { Download } from 'lucide-react';
import DiffViewer from './DiffViewer';
import MigrationReport from './MigrationReport';

interface ResultsDisplayProps {
  original: string;
  migrated: string;
  analysis: any;
  report: string;
}

export default function ResultsDisplay({
  original,
  migrated,
  analysis,
  report,
}: ResultsDisplayProps) {
  const handleDownload = () => {
    const blob = new Blob([migrated], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'migrated-code.java';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="w-full max-w-7xl mx-auto p-6 space-y-6">
      {/* Download Button */}
      <div className="flex justify-end">
        <button
          onClick={handleDownload}
          className="flex items-center px-6 py-3 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 transition-colors"
        >
          <Download className="mr-2" size={20} />
          Download Migrated Code
        </button>
      </div>

      {/* Diff Viewer */}
      <DiffViewer original={original} migrated={migrated} />

      {/* Migration Report */}
      <MigrationReport report={report} analysis={analysis} />
    </div>
  );
}