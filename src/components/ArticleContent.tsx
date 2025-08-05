import React from 'react';
import { Card, Divider } from 'tdesign-react';
import ExecutiveSummary from './ExecutiveSummary';
import DataVisualization from './DataVisualization';
import MarketAnalysis from './MarketAnalysis';
import TrendForecasting from './TrendForecasting';

const ArticleContent: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Article Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Beijing Housing Market Analysis 2024
        </h1>
        <p className="text-xl text-gray-600 mb-6">
          Comprehensive Research on Price Trends, Market Dynamics, and Future Forecasting
        </p>
        <div className="flex items-center justify-center space-x-6 text-sm text-gray-500">
          <span>Published: January 2024</span>
          <span>•</span>
          <span>Author: Real Estate Research Team</span>
          <span>•</span>
          <span>Reading Time: 15 min</span>
        </div>
      </div>

      <Divider />

      {/* Executive Summary */}
      <ExecutiveSummary />

      {/* Data Visualization Dashboard */}
      <DataVisualization />

      {/* Market Analysis */}
      <MarketAnalysis />

      {/* Trend Forecasting */}
      <TrendForecasting />
    </div>
  );
};

export default ArticleContent;