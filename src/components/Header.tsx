import React from 'react';
import { Layout, Button } from 'tdesign-react';
import { HomeIcon, ChartIcon, DataIcon } from 'tdesign-icons-react';

const { Header: THeader } = Layout;

const Header: React.FC = () => {
  return (
    <THeader className="fixed top-0 left-0 right-0 z-50 bg-white shadow-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo and Title */}
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-br from-primary-900 to-primary-600 rounded-lg flex items-center justify-center">
                <ChartIcon className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">Beijing Housing Research</h1>
                <p className="text-xs text-gray-500">Professional Market Analysis</p>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-6">
            <Button variant="text" className="text-gray-600 hover:text-primary-600">
              <HomeIcon className="w-4 h-4 mr-2" />
              Overview
            </Button>
            <Button variant="text" className="text-gray-600 hover:text-primary-600">
              <DataIcon className="w-4 h-4 mr-2" />
              Data Analysis
            </Button>
            <Button variant="text" className="text-gray-600 hover:text-primary-600">
              <ChartIcon className="w-4 h-4 mr-2" />
              Forecasting
            </Button>
          </nav>

          {/* Action Buttons */}
          <div className="flex items-center space-x-3">
            <Button size="small" variant="outline">
              Share
            </Button>
            <Button size="small" theme="primary">
              Download Report
            </Button>
          </div>
        </div>
      </div>
    </THeader>
  );
};

export default Header;