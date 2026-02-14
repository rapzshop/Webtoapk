
import React from 'react';
import { AppConfig } from '../types';

interface MobileMockupProps {
  config: AppConfig;
}

const MobileMockup: React.FC<MobileMockupProps> = ({ config }) => {
  const renderContent = () => {
    if (config.inputType === 'url') {
      return (
        <iframe 
          src={config.url || 'about:blank'} 
          className="w-full h-full border-none rounded-b-[2rem]"
          title="App Preview"
        />
      );
    } else {
      const blob = new Blob([config.htmlContent], { type: 'text/html' });
      const url = URL.createObjectURL(blob);
      return (
        <iframe 
          src={url} 
          className="w-full h-full border-none rounded-b-[2rem]"
          title="App Preview"
        />
      );
    }
  };

  return (
    <div className="relative mx-auto border-gray-800 dark:border-gray-800 bg-gray-800 border-[14px] rounded-[2.5rem] h-[600px] w-[300px] shadow-xl">
      <div className="h-[32px] w-[3px] bg-gray-800 dark:bg-gray-800 absolute -left-[17px] top-[72px] rounded-l-lg"></div>
      <div className="h-[46px] w-[3px] bg-gray-800 dark:bg-gray-800 absolute -left-[17px] top-[124px] rounded-l-lg"></div>
      <div className="h-[46px] w-[3px] bg-gray-800 dark:bg-gray-800 absolute -left-[17px] top-[178px] rounded-l-lg"></div>
      <div className="h-[64px] w-[3px] bg-gray-800 dark:bg-gray-800 absolute -right-[17px] top-[142px] rounded-r-lg"></div>
      <div className="rounded-[2rem] overflow-hidden w-full h-full bg-white dark:bg-gray-900">
        <div className="h-6 w-full bg-slate-100 dark:bg-slate-800 flex items-center justify-between px-6">
          <span className="text-[10px] font-bold text-slate-500">9:41</span>
          <div className="flex gap-1">
            <div className="w-3 h-3 rounded-full bg-slate-300"></div>
            <div className="w-3 h-3 rounded-full bg-slate-300"></div>
          </div>
        </div>
        <div className="h-12 w-full flex items-center px-4 shadow-sm" style={{ backgroundColor: config.themeColor }}>
          <span className="text-white font-medium truncate text-sm">{config.name || 'My App'}</span>
        </div>
        <div className="h-[calc(100%-5rem)] overflow-hidden">
          {renderContent()}
        </div>
      </div>
    </div>
  );
};

export default MobileMockup;
