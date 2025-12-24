'use client';

import { CheckCircle, AlertCircle, TrendingUp } from 'lucide-react';

interface MigrationReportProps {
  report: string;
  analysis: {
    patterns_found: Array<{
      type: string;
      line: number;
      description: string;
      benefit: string;
    }>;
    complexity_score: number;
    migration_confidence: string;
  };
}

export default function MigrationReport({ report, analysis }: MigrationReportProps) {
  const getConfidenceColor = (confidence: string) => {
    switch (confidence.toLowerCase()) {
      case 'high':
        return 'text-green-600 bg-green-100';
      case 'medium':
        return 'text-yellow-600 bg-yellow-100';
      case 'low':
        return 'text-red-600 bg-red-100';
      default:
        return 'text-gray-600 bg-gray-100';
    }
  };

  return (
    <div className="w-full space-y-6">
      {/* Analysis Summary */}
      <div className="bg-white p-6 rounded-lg shadow-lg">
        <h3 className="text-xl font-bold mb-4 text-gray-800 flex items-center">
          <TrendingUp className="mr-2" size={24} />
          Migration Analysis
        </h3>

        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="p-4 bg-blue-50 rounded-lg">
            <p className="text-sm text-gray-600">Patterns Found</p>
            <p className="text-3xl font-bold text-blue-600">
              {analysis.patterns_found?.length || 0}
            </p>
          </div>
          <div className="p-4 bg-purple-50 rounded-lg">
            <p className="text-sm text-gray-600">Complexity Score</p>
            <p className="text-3xl font-bold text-purple-600">
              {analysis.complexity_score || 'N/A'}/10
            </p>
          </div>
        </div>

        <div className="mb-4">
          <span className="text-sm text-gray-600 mr-2">Migration Confidence:</span>
          <span
            className={`px-3 py-1 rounded-full text-sm font-semibold ${getConfidenceColor(
              analysis.migration_confidence || 'medium'
            )}`}
          >
            {analysis.migration_confidence?.toUpperCase() || 'MEDIUM'}
          </span>
        </div>

        {/* Patterns Found */}
        {analysis.patterns_found && analysis.patterns_found.length > 0 && (
          <div className="mt-6">
            <h4 className="font-semibold text-gray-700 mb-3">Improvements Applied:</h4>
            <div className="space-y-3">
              {analysis.patterns_found.map((pattern, idx) => (
                <div key={idx} className="flex items-start p-3 bg-gray-50 rounded-lg">
                  <CheckCircle className="text-green-500 mr-3 mt-1 flex-shrink-0" size={20} />
                  <div>
                    <p className="font-medium text-gray-800">{pattern.description}</p>
                    <p className="text-sm text-gray-600 mt-1">
                      <span className="font-semibold">Type:</span> {pattern.type} •{' '}
                      <span className="font-semibold">Line:</span> {pattern.line}
                    </p>
                    <p className="text-sm text-green-700 mt-1">
                      ✓ {pattern.benefit}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Detailed Report */}
      <div className="bg-white p-6 rounded-lg shadow-lg">
        <h3 className="text-xl font-bold mb-4 text-gray-800 flex items-center">
          <AlertCircle className="mr-2" size={24} />
          Migration Report
        </h3>
        <div className="prose max-w-none">
          <pre className="whitespace-pre-wrap text-sm text-gray-700 bg-gray-50 p-4 rounded-lg">
            {report}
          </pre>
        </div>
      </div>
    </div>
  );
}