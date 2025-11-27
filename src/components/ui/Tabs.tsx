import React, { useState } from 'react';
import { TabItem } from '../../types';

interface TabsProps {
  items: TabItem[];
  onChange?: (id: string) => void;
  className?: string;
}

export const Tabs: React.FC<TabsProps> = ({ items, onChange, className = '' }) => {
  const [activeTab, setActiveTab] = useState(items.findIndex(item => item.active) || 0);

  const handleTabClick = (index: number, id: string) => {
    setActiveTab(index);
    if (onChange) {
      onChange(id);
    }
  };

  return (
    <div className={`border-b border-gray-200 ${className}`}>
      <nav className="-mb-px flex space-x-8" aria-label="Tabs">
        {items.map((tab, index) => (
          <button
            key={tab.id}
            onClick={() => handleTabClick(index, tab.id)}
            className={`
              whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm
              ${
                activeTab === index
                  ? 'border-[#FFD200] text-[#2D2D2D]'
                  : 'border-transparent text-[#65737E] hover:text-[#2D2D2D] hover:border-gray-300'
              }
            `}
            aria-current={activeTab === index ? 'page' : undefined}
          >
            <div className="flex items-center">
              {tab.label}
              {tab.count !== undefined && (
                <span
                  className={`ml-2 py-0.5 px-2 rounded-full text-xs font-medium ${
                    activeTab === index ? 'bg-[#FFD200] text-[#2D2D2D]' : 'bg-gray-100 text-gray-600'
                  }`}
                >
                  {tab.count}
                </span>
              )}
            </div>
          </button>
        ))}
      </nav>
    </div>
  );
};
