'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/lib/AuthContext';
import { useRouter } from 'next/navigation';
import CodeUpload from '@/components/CodeUpload';
import ResultsDisplay from '@/components/ResultsDisplay';
import { migrateCode } from '@/lib/api';
import { AlertCircle, LogOut, History, Code, Sparkles } from 'lucide-react';
import Link from 'next/link';

export default function MigratePage() {
  const { user, loading: authLoading, logout } = useAuth();
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/login');
    }
  }, [user, authLoading, router]);

  const handleMigrate = async (code: string) => {
    setIsLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await migrateCode(code);

      if (response.success) {
        setResult(response);
      } else {
        setError(response.error || 'Migration failed');
      }
    } catch (err: any) {
      setError(err.response?.data?.detail || err.message || 'An error occurred');
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setResult(null);
    setError(null);
  };

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
        <div className="text-xl text-gray-600">Loading...</div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Navigation */}
      <nav className="bg-white shadow-md border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-8">
            <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Code Migration Tool
            </h1>
            <div className="flex space-x-2">
              <Link
                href="/migrate"
                className="flex items-center px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-lg font-medium shadow-md"
              >
                <Code className="mr-2" size={18} />
                Migrate
              </Link>
              <Link
                href="/history"
                className="flex items-center px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg font-medium transition-colors"
              >
                <History className="mr-2" size={18} />
                History
              </Link>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <div className="text-right">
              <p className="text-sm text-gray-500">Welcome back</p>
              <p className="font-semibold text-gray-800">{user.username}</p>
            </div>
            <button
              onClick={logout}
              className="flex items-center px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg font-medium transition-colors"
            >
              <LogOut className="mr-2" size={18} />
              Logout
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12">
        {!result && (
          <div className="text-center mb-8">
            <div className="inline-flex items-center px-4 py-2 bg-white rounded-full shadow-md mb-4">
              <Sparkles className="text-yellow-500 mr-2" size={20} />
              <span className="text-sm font-medium text-gray-700">
                AI-Powered Migration
              </span>
            </div>
            <h2 className="text-4xl font-bold text-gray-900 mb-3">
              Transform Your Java Code
            </h2>
            <p className="text-xl text-gray-600">
              Modernize Java 8 to Java 21 instantly with AI
            </p>
          </div>
        )}

        {/* Error Display */}
        {error && (
          <div className="max-w-4xl mx-auto mb-6 p-4 bg-red-50 border-2 border-red-200 rounded-xl flex items-center shadow-md">
            <AlertCircle className="text-red-500 mr-3 flex-shrink-0" size={24} />
            <div>
              <p className="text-red-800 font-semibold">Migration Failed</p>
              <p className="text-red-600 text-sm">{error}</p>
            </div>
          </div>
        )}

        {/* Main Content */}
        {!result ? (
          <CodeUpload onMigrate={handleMigrate} isLoading={isLoading} />
        ) : (
          <>
            <div className="text-center mb-6">
              <button
                onClick={handleReset}
                className="px-6 py-3 bg-gradient-to-r from-gray-600 to-gray-700 text-white font-semibold rounded-lg hover:from-gray-700 hover:to-gray-800 transition-all shadow-md"
              >
                ← Migrate Another File
              </button>
            </div>
            <ResultsDisplay
              original={result.original}
              migrated={result.migrated}
              analysis={result.analysis}
              report={result.report}
            />
          </>
        )}
      </div>
    </div>
  );
}