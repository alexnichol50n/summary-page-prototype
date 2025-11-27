import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Header } from '../layout/Header';
import { Sidebar } from '../navigation/Sidebar';
import { Tabs } from '../ui/Tabs';
import { DocumentList, DocumentCard } from '../document/DocumentCard';
import { DocumentViewer } from '../document/DocumentViewer';
import { Document } from '../../types';

// Mock data for demonstration
const mockDocuments: Document[] = [
  {
    id: '1',
    title: 'Certificate of Insurance',
    type: 'web',
    uploadedAt: '2 hours ago',
    status: 'approved'
  },
  {
    id: '2',
    title: 'Claim Form',
    type: 'pdf',
    uploadedAt: '1 day ago',
    status: 'pending'
  },
  {
    id: '3',
    title: 'Damage Report',
    type: 'doc',
    uploadedAt: '2 days ago',
    status: 'rejected'
  },
  {
    id: '4',
    title: 'Estimate',
    type: 'xls',
    uploadedAt: '3 days ago',
    status: 'approved'
  },
];

const tabItems = [
  { id: 'assessment', label: 'Assessment', active: true },
  { id: 'documents', label: 'Documents', count: 4 },
  { id: 'activity', label: 'Activity Log' },
  { id: 'notes', label: 'Notes' },
];

export const Dashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState('assessment');
  const [selectedDocument, setSelectedDocument] = useState<Document | null>(null);
  const navigate = useNavigate();

  const handleTabChange = (tabId: string) => {
    setActiveTab(tabId);
  };

  const handleDocumentSelect = (document: Document) => {
    setSelectedDocument(document);
  };

  const handleBackToList = () => {
    setSelectedDocument(null);
  };

  const handleBeginAssessment = () => {
    // Navigate to assessment start page or open assessment modal
    console.log('Begin assessment session');
  };

  return (
    <div className="h-screen flex flex-col bg-gray-50">
      <Header onBeginAssessment={handleBeginAssessment} />
      
      <div className="flex flex-1 overflow-hidden">
        <Sidebar />
        
        <main className="flex-1 overflow-y-auto focus:outline-none">
          <div className="py-6">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
              {/* Breadcrumb */}
              <nav className="flex items-center text-sm font-medium text-gray-500 mb-6">
                <a href="#" className="text-gray-700 hover:text-gray-900">Dashboard</a>
                <span className="mx-2">/</span>
                <span className="text-gray-500">Claim #12345</span>
              </nav>
              
              {/* Tabs */}
              <Tabs items={tabItems} onChange={handleTabChange} className="mb-6" />
              
              {/* Main Content */}
              <div className="bg-white shadow overflow-hidden sm:rounded-lg">
                <div className="px-4 py-5 sm:px-6 border-b border-gray-200">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg leading-6 font-medium text-gray-900">
                      Claim Summary
                    </h3>
                    <div className="flex space-x-3">
                      <button
                        type="button"
                        className="inline-flex items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-yellow-500"
                      >
                        Edit Claim
                      </button>
                      <button
                        type="button"
                        className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-yellow-500 hover:bg-yellow-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-yellow-500"
                      >
                        Save Changes
                      </button>
                    </div>
                  </div>
                </div>
                
                <div className="px-4 py-5 sm:p-6">
                  {!selectedDocument ? (
                    <div className="space-y-6">
                      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                        <div className="bg-white overflow-hidden shadow rounded-lg">
                          <div className="px-4 py-5 sm:p-6">
                            <div className="flex items-center">
                              <div className="flex-shrink-0 bg-yellow-100 rounded-md p-3">
                                <div className="h-6 w-6 text-yellow-600">
                                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                                  </svg>
                                </div>
                              </div>
                              <div className="ml-5 w-0 flex-1">
                                <dl>
                                  <dt className="text-sm font-medium text-gray-500 truncate">Total Documents</dt>
                                  <dd className="flex items-baseline">
                                    <div className="text-2xl font-semibold text-gray-900">24</div>
                                    <div className="ml-2 flex items-baseline text-sm font-semibold text-green-600">
                                      <svg className="self-center flex-shrink-0 h-5 w-5 text-green-500" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                                        <path fillRule="evenodd" d="M5.293 9.707a1 1 0 010-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 01-1.414 1.414L11 7.414V15a1 1 0 11-2 0V7.414L6.707 9.707a1 1 0 01-1.414 0z" clipRule="evenodd" />
                                      </svg>
                                      <span className="sr-only">Increased by</span>
                                      12%
                                    </div>
                                  </dd>
                                </dl>
                              </div>
                            </div>
                          </div>
                        </div>
                        
                        <div className="bg-white overflow-hidden shadow rounded-lg">
                          <div className="px-4 py-5 sm:p-6">
                            <div className="flex items-center">
                              <div className="flex-shrink-0 bg-green-100 rounded-md p-3">
                                <div className="h-6 w-6 text-green-600">
                                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                  </svg>
                                </div>
                              </div>
                              <div className="ml-5 w-0 flex-1">
                                <dl>
                                  <dt className="text-sm font-medium text-gray-500 truncate">Approved</dt>
                                  <dd className="flex items-baseline">
                                    <div className="text-2xl font-semibold text-gray-900">18</div>
                                    <div className="ml-2 flex items-baseline text-sm font-semibold text-green-600">
                                      <svg className="self-center flex-shrink-0 h-5 w-5 text-green-500" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                                        <path fillRule="evenodd" d="M5.293 9.707a1 1 0 010-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 01-1.414 1.414L11 7.414V15a1 1 0 11-2 0V7.414L6.707 9.707a1 1 0 01-1.414 0z" clipRule="evenodd" />
                                      </svg>
                                      <span className="sr-only">Increased by</span>
                                      5.4%
                                    </div>
                                  </dd>
                                </dl>
                              </div>
                            </div>
                          </div>
                        </div>
                        
                        <div className="bg-white overflow-hidden shadow rounded-lg">
                          <div className="px-4 py-5 sm:p-6">
                            <div className="flex items-center">
                              <div className="flex-shrink-0 bg-yellow-100 rounded-md p-3">
                                <div className="h-6 w-6 text-yellow-600">
                                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                  </svg>
                                </div>
                              </div>
                              <div className="ml-5 w-0 flex-1">
                                <dl>
                                  <dt className="text-sm font-medium text-gray-500 truncate">Pending Review</dt>
                                  <dd className="text-2xl font-semibold text-gray-900">4</dd>
                                </dl>
                              </div>
                            </div>
                          </div>
                        </div>
                        
                        <div className="bg-white overflow-hidden shadow rounded-lg">
                          <div className="px-4 py-5 sm:p-6">
                            <div className="flex items-center">
                              <div className="flex-shrink-0 bg-red-100 rounded-md p-3">
                                <div className="h-6 w-6 text-red-600">
                                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                  </svg>
                                </div>
                              </div>
                              <div className="ml-5 w-0 flex-1">
                                <dl>
                                  <dt className="text-sm font-medium text-gray-500 truncate">Rejected</dt>
                                  <dd className="text-2xl font-semibold text-gray-900">2</dd>
                                </dl>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      <div className="bg-white shadow overflow-hidden sm:rounded-lg">
                        <div className="px-4 py-5 sm:px-6 border-b border-gray-200">
                          <h3 className="text-lg leading-6 font-medium text-gray-900">Documents</h3>
                          <p className="mt-1 max-w-2xl text-sm text-gray-500">List of all documents related to this claim</p>
                        </div>
                        <div className="bg-white overflow-hidden">
                          <div className="p-6">
                            <DocumentList documents={mockDocuments} onDocumentClick={handleDocumentSelect} />
                          </div>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <DocumentViewer 
                      document={{
                        title: selectedDocument.title,
                        type: selectedDocument.type,
                        url: `#document-${selectedDocument.id}`
                      }}
                      onClose={handleBackToList}
                    />
                  )}
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};
