'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/lib/AuthContext';
import { useRouter } from 'next/navigation';
import { getHistory, getMigrationDetail, deleteMigration } from '@/lib/api';
import { LogOut, Code, History as HistoryIcon, Calendar, ChevronRight, Trash2, AlertTriangle } from 'lucide-react';
import Link from 'next/link';
import ResultsDisplay from '@/components/ResultsDisplay';

export default function HistoryPage() {
  const { user, loading: authLoading, logout } = useAuth();
  const router = useRouter();
  const [history, setHistory] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedMigration, setSelectedMigration] = useState<any>(null);
  const [deleteConfirm, setDeleteConfirm] = useState<number | null>(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/login');
    }
  }, [user, authLoading, router]);

  useEffect(() => {
    if (user) {
      loadHistory();
    }
  }, [user]);

  const loadHistory = async () => {
    try {
      const response = await getHistory();
      setHistory(response.migrations);
    } catch (error) {
      console.error('Failed to load history:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleViewDetails = async (id: number) => {
    try {
      const detail = await getMigrationDetail(id);
      setSelectedMigration(detail);
    } catch (error) {
      console.error('Failed to load migration details:', error);
    }
  };

  const handleDelete = async (id: number) => {
    setDeleting(true);
    try {
      await deleteMigration(id);
      setHistory(history.filter(item => item.id !== id));
      setDeleteConfirm(null);
    } catch (error) {
      console.error('Failed to delete migration:', error);
      alert('Failed to delete migration. Please try again.');
    } finally {
      setDeleting(false);
    }
  };

  if (authLoading || loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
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
                className="flex items-center px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg font-medium transition-colors"
              >
                <Code className="mr-2" size={18} />
                Migrate
              </Link>
              <Link
                href="/history"
                className="flex items-center px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-lg font-medium shadow-md"
              >
                <HistoryIcon className="mr-2" size={18} />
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
        {selectedMigration ? (
          <div>
            <button
              onClick={() => setSelectedMigration(null)}
              className="mb-6 px-6 py-2 bg-gradient-to-r from-gray-600 to-gray-700 text-white font-semibold rounded-lg hover:from-gray-700 hover:to-gray-800 transition-all shadow-md"
            >
              ← Back to History
            </button>
            <ResultsDisplay
              original={selectedMigration.original}
              migrated={selectedMigration.migrated}
              analysis={selectedMigration.analysis}
              report={selectedMigration.report}
            />
          </div>
        ) : (
          <div className="max-w-6xl mx-auto">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-4xl font-bold text-gray-900 mb-2">Migration History</h2>
                <p className="text-gray-600">View and manage your past code migrations</p>
              </div>
              {history.length > 0 && (
                <div className="text-right">
                  <p className="text-3xl font-bold text-blue-600">{history.length}</p>
                  <p className="text-sm text-gray-600">Total Migrations</p>
                </div>
              )}
            </div>

            {history.length === 0 ? (
              <div className="bg-white rounded-xl shadow-lg p-12 text-center border border-gray-200">
                <div className="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-blue-100 to-purple-100 rounded-full flex items-center justify-center">
                  <HistoryIcon size={48} className="text-blue-600" />
                </div>
                <h3 className="text-2xl font-bold text-gray-800 mb-3">
                  No migrations yet
                </h3>
                <p className="text-gray-600 mb-8 max-w-md mx-auto">
                  Start by migrating your first Java code to see your history here!
                </p>
                <Link
                  href="/migrate"
                  className="inline-flex items-center px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all shadow-lg"
                >
                  <Code className="mr-2" size={20} />
                  Start Migrating
                </Link>
              </div>
            ) : (
              <div className="space-y-4">
                {history.map((item) => (
                  <div
                    key={item.id}
                    className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all border border-gray-200 overflow-hidden"
                  >
                    <div className="p-6">
                      <div className="flex items-start justify-between">
                        <div className="flex-1 cursor-pointer" onClick={() => handleViewDetails(item.id)}>
                          <div className="flex items-center text-sm text-gray-500 mb-3">
                            <Calendar size={16} className="mr-2" />
                            {new Date(item.created_at).toLocaleString()}
                          </div>
                          <div className="bg-gradient-to-r from-gray-50 to-gray-100 p-4 rounded-lg border border-gray-200 mb-3">
                            <pre className="text-sm font-mono overflow-auto max-h-32 text-gray-800">
                              {item.original_code}
                            </pre>
                          </div>
                          <div className="flex items-center gap-4">
                            <span className="inline-flex items-center px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
                              {item.analysis?.patterns_found?.length || 0} improvements
                            </span>
                            <span className="text-sm text-gray-500 flex items-center">
                              Click to view details <ChevronRight size={16} className="ml-1" />
                            </span>
                          </div>
                        </div>
                        
                        {/* Delete Button */}
                        <div className="ml-4">
                          {deleteConfirm === item.id ? (
                            <div className="flex flex-col gap-2">
                              <div className="flex items-center gap-2 text-sm text-red-600 mb-2">
                                <AlertTriangle size={16} />
                                <span>Delete this?</span>
                              </div>
                              <div className="flex gap-2">
                                <button
                                  onClick={() => handleDelete(item.id)}
                                  disabled={deleting}
                                  className="px-3 py-1 bg-red-600 text-white text-sm rounded-lg hover:bg-red-700 disabled:bg-gray-300 transition-colors"
                                >
                                  {deleting ? 'Deleting...' : 'Yes'}
                                </button>
                                <button
                                  onClick={() => setDeleteConfirm(null)}
                                  disabled={deleting}
                                  className="px-3 py-1 bg-gray-300 text-gray-700 text-sm rounded-lg hover:bg-gray-400 transition-colors"
                                >
                                  No
                                </button>
                              </div>
                            </div>
                          ) : (
                            <button
                              onClick={() => setDeleteConfirm(item.id)}
                              className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                              title="Delete migration"
                            >
                              <Trash2 size={20} />
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}