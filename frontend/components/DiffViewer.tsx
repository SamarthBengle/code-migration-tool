'use client';

import ReactDiffViewer from 'react-diff-viewer-continued';

interface DiffViewerProps {
  original: string;
  migrated: string;
}

export default function DiffViewer({ original, migrated }: DiffViewerProps) {
  return (
    <div className="w-full">
      <h3 className="text-xl font-bold mb-4 text-gray-800">Code Comparison</h3>
      <div className="border rounded-lg overflow-hidden shadow-lg">
        <ReactDiffViewer
          oldValue={original}
          newValue={migrated}
          splitView={true}
          leftTitle="Original (Java 8)"
          rightTitle="Migrated (Java 21)"
          styles={{
            variables: {
              light: {
                diffViewerBackground: '#fff',
                addedBackground: '#e6ffed',
                removedBackground: '#ffeef0',
              },
            },
          }}
        />
      </div>
    </div>
  );
}