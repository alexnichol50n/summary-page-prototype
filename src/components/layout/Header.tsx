import React from 'react';
import { Button } from '../ui/Button';
import { User, ChevronDown, Bell } from 'lucide-react';

interface HeaderProps {
  onBeginAssessment?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onBeginAssessment }) => {
  return (
    <header className="bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <div className="flex-shrink-0 flex items-center">
              <img
                className="h-8 w-auto"
                src="/logo.svg"
                alt="Assessor Admin"
              />
              <span className="ml-2 text-xl font-bold text-gray-900">Assessor Administration Panel</span>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <Button 
              variant="primary" 
              size="md"
              onClick={onBeginAssessment}
            >
              Begin Assessment Session
            </Button>
            
            <nav className="flex space-x-8">
              <div className="flex items-center space-x-1 text-gray-600 hover:text-gray-900 cursor-pointer">
                <span>Permission Requests</span>
                <ChevronDown className="h-4 w-4" />
              </div>
              <div className="flex items-center space-x-1 text-gray-600 hover:text-gray-900 cursor-pointer">
                <span>Claims</span>
                <ChevronDown className="h-4 w-4" />
              </div>
            </nav>
            
            <div className="ml-4 flex items-center md:ml-6">
              <button
                type="button"
                className="p-1 rounded-full text-gray-400 hover:text-gray-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-yellow-500"
              >
                <span className="sr-only">View notifications</span>
                <Bell className="h-6 w-6" />
              </button>
              
              <div className="ml-3 relative">
                <div className="flex items-center space-x-2 cursor-pointer">
                  <div className="h-8 w-8 rounded-full bg-gray-200 flex items-center justify-center">
                    <User className="h-5 w-5 text-gray-500" />
                  </div>
                  <ChevronDown className="h-4 w-4 text-gray-500" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
