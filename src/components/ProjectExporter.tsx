import React, { useState } from 'react';
import { Download, FileText, Archive, Code, ExternalLink } from 'lucide-react';
import { useProject } from '../context/ProjectContext';

interface ProjectExporterProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ProjectExporter: React.FC<ProjectExporterProps> = ({ isOpen, onClose }) => {
  const { currentProject } = useProject();
  const [exportFormat, setExportFormat] = useState<'zip' | 'github' | 'codesandbox'>('zip');
  const [isExporting, setIsExporting] = useState(false);

  if (!isOpen || !currentProject) return null;

  const handleExport = async () => {
    setIsExporting(true);
    
    try {
      switch (exportFormat) {
        case 'zip':
          await exportAsZip();
          break;
        case 'github':
          await exportToGitHub();
          break;
        case 'codesandbox':
          await exportToCodeSandbox();
          break;
      }
    } catch (error) {
      console.error('Export failed:', error);
    }
    
    setIsExporting(false);
    onClose();
  };

  const exportAsZip = async () => {
    // Mock ZIP export - in real implementation, would create actual ZIP file
    const blob = new Blob(['Mock ZIP content'], { type: 'application/zip' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${currentProject.name.replace(/\s+/g, '-').toLowerCase()}.zip`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const exportToGitHub = async () => {
    // Mock GitHub export
    window.open('https://github.com/new', '_blank');
  };

  const exportToCodeSandbox = async () => {
    // Mock CodeSandbox export
    window.open('https://codesandbox.io/s/new', '_blank');
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-gray-800 rounded-2xl p-6 max-w-md w-full mx-4 border border-gray-700">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-semibold text-white">Export Project</h3>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-700 rounded-lg transition-colors"
          >
            ✕
          </button>
        </div>

        <div className="space-y-4 mb-6">
          <button
            onClick={() => setExportFormat('zip')}
            className={`w-full p-4 rounded-xl border-2 transition-all ${
              exportFormat === 'zip'
                ? 'border-blue-500 bg-blue-500/10'
                : 'border-gray-600 hover:border-gray-500'
            }`}
          >
            <div className="flex items-center space-x-3">
              <Archive className="text-blue-400" size={24} />
              <div className="text-left">
                <div className="font-medium text-white">Download ZIP</div>
                <div className="text-sm text-gray-400">Download all files as a ZIP archive</div>
              </div>
            </div>
          </button>

          <button
            onClick={() => setExportFormat('github')}
            className={`w-full p-4 rounded-xl border-2 transition-all ${
              exportFormat === 'github'
                ? 'border-blue-500 bg-blue-500/10'
                : 'border-gray-600 hover:border-gray-500'
            }`}
          >
            <div className="flex items-center space-x-3">
              <Code className="text-blue-400" size={24} />
              <div className="text-left">
                <div className="font-medium text-white">Push to GitHub</div>
                <div className="text-sm text-gray-400">Create a new GitHub repository</div>
              </div>
            </div>
          </button>

          <button
            onClick={() => setExportFormat('codesandbox')}
            className={`w-full p-4 rounded-xl border-2 transition-all ${
              exportFormat === 'codesandbox'
                ? 'border-blue-500 bg-blue-500/10'
                : 'border-gray-600 hover:border-gray-500'
            }`}
          >
            <div className="flex items-center space-x-3">
              <ExternalLink className="text-blue-400" size={24} />
              <div className="text-left">
                <div className="font-medium text-white">Open in CodeSandbox</div>
                <div className="text-sm text-gray-400">Continue editing online</div>
              </div>
            </div>
          </button>
        </div>

        <div className="flex space-x-3">
          <button
            onClick={onClose}
            className="flex-1 px-4 py-2 border border-gray-600 text-gray-300 rounded-lg hover:bg-gray-700 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleExport}
            disabled={isExporting}
            className="flex-1 px-4 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 text-white rounded-lg transition-colors flex items-center justify-center space-x-2"
          >
            {isExporting ? (
              <>
                <Loader2 size={16} className="animate-spin" />
                <span>Exporting...</span>
              </>
            ) : (
              <>
                <Download size={16} />
                <span>Export</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};