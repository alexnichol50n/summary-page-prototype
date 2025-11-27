import React from 'react';
import { Button } from '../ui/Button';
import { ChevronLeft, ChevronRight, ZoomIn, ZoomOut, RotateCw, Download, FileText } from 'lucide-react';

interface DocumentViewerProps {
  document: {
    title: string;
    type: 'web' | 'pdf' | 'doc' | 'xls';
    url: string;
  };
  onClose?: () => void;
}

export const DocumentViewer: React.FC<DocumentViewerProps> = ({ document, onClose }) => {
  return (
    <div className="flex flex-col h-full bg-gray-50 rounded-lg overflow-hidden border border-gray-200">
      {/* Document Viewer Toolbar */}
      <div className="bg-white border-b border-gray-200 px-4 py-2 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Button variant="ghost" size="sm" onClick={onClose}>
            <ChevronLeft className="h-4 w-4 mr-1" />
            Back to list
          </Button>
          <span className="text-sm text-gray-500">|</span>
          <span className="text-sm font-medium text-gray-700">{document.title}</span>
        </div>
        
        <div className="flex items-center space-x-2">
          <div className="flex items-center space-x-1 bg-gray-100 rounded-md p-1">
            <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
              <ZoomOut className="h-4 w-4" />
            </Button>
            <span className="text-xs text-gray-500">100%</span>
            <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
              <ZoomIn className="h-4 w-4" />
            </Button>
          </div>
          
          <Button variant="ghost" size="sm">
            <RotateCw className="h-4 w-4 mr-1" />
            Rotate
          </Button>
          
          <Button variant="ghost" size="sm">
            <Download className="h-4 w-4 mr-1" />
            Download
          </Button>
          
          <div className="flex items-center space-x-1">
            <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <span className="text-xs text-gray-500">1 of 1</span>
            <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
      
      {/* Document Content */}
      <div className="flex-1 flex items-center justify-center p-8 overflow-auto">
        <div className="bg-white shadow-lg rounded-md overflow-hidden max-w-4xl w-full">
          <div className="p-4 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-medium text-gray-900">{document.title}</h3>
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                {document.type.toUpperCase()}
              </span>
            </div>
          </div>
          
          <div className="p-8 bg-gray-50 flex items-center justify-center min-h-[500px]">
            <div className="text-center">
              <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-blue-100">
                <FileText className="h-6 w-6 text-blue-600" />
              </div>
              <h3 className="mt-2 text-sm font-medium text-gray-900">Document Preview</h3>
              <p className="mt-1 text-sm text-gray-500">
                This is a placeholder for the {document.type.toUpperCase()} document viewer.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
