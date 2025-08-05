import React from 'react';
import { Card, Tag } from 'tdesign-react';
import { TrendingUpIcon, HomeIcon, ChartIcon } from 'tdesign-icons-react';

const ExecutiveSummary: React.FC = () => {
  return (
    <div className="mb-12">
      <h2 className="text-3xl font-bold text-gray-900 mb-6">Executive Summary</h2>
      
      {/* Key Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Card className="hover-lift">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
              <TrendingUpIcon className="w-6 h-6 text-primary-600" />
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-900">8.5%</div>
              <p className="text-sm text-gray-500 font-medium">Average Price Growth</p>
              <p className="text-xs text-gray-400">Year-over-year increase</p>
            </div>
          </div>
        </Card>

        <Card className="hover-lift">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <HomeIcon className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-900">¥65,420</div>
              <p className="text-sm text-gray-500 font-medium">Average Price</p>
              <p className="text-xs text-gray-400">Per square meter</p>
            </div>
          </div>
        </Card>

        <Card className="hover-lift">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
              <ChartIcon className="w-6 h-6 text-orange-600" />
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-900">142,580</div>
              <p className="text-sm text-gray-500 font-medium">Market Volume</p>
              <p className="text-xs text-gray-400">Units sold in 2024</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Summary Content */}
      <Card className="section-card">
        <div className="prose max-w-none">
          <p className="text-lg text-gray-700 leading-relaxed mb-6">
            Beijing's housing market in 2024 demonstrates continued resilience with moderate growth patterns. 
            Our comprehensive analysis reveals a <strong>8.5% year-over-year price increase</strong>, driven by 
            sustained demand in prime districts and limited supply in central areas.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-6">
            <div>
              <h4 className="text-lg font-semibold text-gray-900 mb-3">Key Findings</h4>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start space-x-2">
                  <span className="w-2 h-2 bg-primary-500 rounded-full mt-2 flex-shrink-0"></span>
                  <span>Central districts (Dongcheng, Xicheng) show strongest price appreciation</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="w-2 h-2 bg-primary-500 rounded-full mt-2 flex-shrink-0"></span>
                  <span>New development supply concentrated in outer ring areas</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="w-2 h-2 bg-primary-500 rounded-full mt-2 flex-shrink-0"></span>
                  <span>Luxury segment outperforms mid-range market by 12%</span>
                </li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold text-gray-900 mb-3">Market Outlook</h4>
              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <Tag theme="success" variant="light">Positive</Tag>
                  <span className="text-gray-700">Continued demand growth</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Tag theme="warning" variant="light">Moderate</Tag>
                  <span className="text-gray-700">Supply constraints</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Tag theme="primary" variant="light">Stable</Tag>
                  <span className="text-gray-700">Policy environment</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default ExecutiveSummary;