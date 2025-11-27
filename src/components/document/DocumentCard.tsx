import React from 'react';
import { Document } from '../../types';
import { StatusBadge } from '../ui/StatusBadge';
import { FileText, ExternalLink } from 'lucide-react';

const documentIcons = {
  web: <ExternalLink className="h-4 w-4 text-gray-500" />,
  pdf: <FileText className="h-4 w-4 text-red-500" />,
  doc: <FileText className="h-4 w-4 text-blue-500" />,
  xls: <FileText className="h-4 w-4 text-green-500" />,
};

interface DocumentCardProps {
  document: Document;
  onClick?: () => void;
  className?: string;
}

export const DocumentCard: React.FC<DocumentCardProps> = ({ document, onClick, className = '' }) => {
  return (
    <div 
      className={`p-4 border border-gray-200 rounded-lg hover:shadow-md transition-shadow cursor-pointer ${className}`}
      onClick={onClick}
    >
      <div className="flex items-start justify-between">
        <div className="flex items-start space-x-3">
          <div className="flex-shrink-0 mt-0.5">
            {documentIcons[document.type]}
          </div>
          <div>
            <h4 className="text-sm font-medium text-gray-900">{document.title}</h4>
            <p className="text-xs text-gray-500 mt-1">Uploaded {document.uploadedAt}</p>
          </div>
        </div>
        <StatusBadge status={document.status} />
      </div>
    </div>
  );
};

// Document List component to display multiple documents
interface DocumentListProps {
  documents: Document[];
  onDocumentClick?: (document: Document) => void;
}

export const DocumentList: React.FC<DocumentListProps> = ({ documents, onDocumentClick }) => {
  const handleClick = (doc: Document) => {
    if (onDocumentClick) {
      onDocumentClick(doc);
    }
  };

  return (
    <div className="space-y-3">
      {documents.map((doc) => (
        <div key={doc.id} onClick={() => handleClick(doc)}>
          <DocumentCard document={doc} />
        </div>
      ))}
    </div>
  );
};
