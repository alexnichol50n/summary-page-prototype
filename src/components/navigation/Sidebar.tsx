import React from 'react';
import { NavItem } from '../../types';
import { Button } from '../ui/Button';
import { Home, FileText, CheckSquare, MessageSquare, Settings, ChevronRight } from 'lucide-react';

const navigation: NavItem[] = [
  { id: 'dashboard', label: 'Dashboard', icon: <Home className="h-5 w-5" />, active: true },
  { id: 'claims', label: 'Claims', icon: <FileText className="h-5 w-5" />, count: 4 },
  { id: 'coverage-check', label: 'Coverage Check', icon: <CheckSquare className="h-5 w-5" /> },
  { id: 'documents', label: 'Supporting Documents', icon: <FileText className="h-5 w-5" /> },
  { id: 'communication', label: 'Communication', icon: <MessageSquare className="h-5 w-5" />, count: 2 },
  { id: 'settings', label: 'Settings', icon: <Settings className="h-5 w-5" /> },
];

export const Sidebar: React.FC = () => {
  return (
    <div className="hidden md:flex md:flex-shrink-0">
      <div className="flex flex-col w-64 border-r border-gray-200 bg-white">
        <div className="h-0 flex-1 flex flex-col pt-5 pb-4 overflow-y-auto">
          <div className="flex-1 px-3 space-y-1">
            {navigation.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`group flex items-center px-2 py-2 text-sm font-medium rounded-md ${
                  item.active
                    ? 'bg-yellow-50 text-yellow-700 border-l-4 border-yellow-500'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                }`}
              >
                <span
                  className={`mr-3 flex-shrink-0 h-6 w-6 ${
                    item.active ? 'text-yellow-500' : 'text-gray-400 group-hover:text-gray-500'
                  }`}
                  aria-hidden="true"
                >
                  {item.icon}
                </span>
                {item.label}
                {item.count && (
                  <span
                    className={`ml-auto inline-block py-0.5 px-3 text-xs rounded-full ${
                      item.active
                        ? 'bg-yellow-100 text-yellow-800'
                        : 'bg-gray-100 text-gray-600 group-hover:bg-gray-200'
                    }`}
                  >
                    {item.count}
                  </span>
                )}
                {!item.active && (
                  <ChevronRight className="ml-auto h-4 w-4 text-gray-400 group-hover:text-gray-500" />
                )}
              </a>
            ))}
          </div>
        </div>
        
        <div className="flex-shrink-0 flex border-t border-gray-200 p-4">
          <div className="flex-shrink-0 group block">
            <div className="flex items-center">
              <div>
                <div className="h-9 w-9 rounded-full bg-gray-300 flex items-center justify-center">
                  <span className="text-gray-600 text-sm font-medium">AN</span>
                </div>
              </div>
              <div className="ml-3">
                <p className="text-sm font-medium text-gray-700 group-hover:text-gray-900">Alex Nicholson</p>
                <Button variant="link" size="sm" className="text-xs text-gray-500 hover:text-gray-700">
                  View profile
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
