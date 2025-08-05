import React from 'react';
import { Card, Button, Alert } from 'tdesign-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, ComposedChart, Bar } from 'recharts';
import { TrendingUpIcon, CalendarIcon } from 'tdesign-icons-react';

const TrendForecasting: React.FC = () => {
  // Forecast data for the next 12 months
  const forecastData = [
    { month: 'Jan 2024', actual: 65420, predicted: 65420, confidence: 95, scenario: 'baseline' },
    { month: 'Feb 2024', actual: null, predicted: 66180, confidence: 92, scenario: 'baseline' },
    { month: 'Mar 2024', actual: null, predicted: 66850, confidence: 89, scenario: 'baseline' },
    { month: 'Apr 2024', actual: null, predicted: 67420, confidence: 86, scenario: 'baseline' },
    { month: 'May 2024', actual: null, predicted: 68100, confidence: 83, scenario: 'baseline' },
    { month: 'Jun 2024', actual: null, predicted: 68650, confidence: 80, scenario: 'baseline' },
    { month: 'Jul 2024', actual: null, predicted: 69200, confidence: 77, scenario: 'baseline' },
    { month: 'Aug 2024', actual: null, predicted: 69800, confidence: 74, scenario: 'baseline' },
    { month: 'Sep 2024', actual: null, predicted: 70350, confidence: 71, scenario: 'baseline' },
    { month: 'Oct 2024', actual: null, predicted: 70900, confidence: 68, scenario: 'baseline' },
    { month: 'Nov 2024', actual: null, predicted: 71450, confidence: 65, scenario: 'baseline' },
    { month: 'Dec 2024', actual: null, predicted: 72000, confidence: 62, scenario: 'baseline' }
  ];

  // Scenario analysis data
  const scenarioData = [
    {
      scenario: 'Optimistic',
      q1_2024: 68500,
      q2_2024: 71200,
      q3_2024: 74800,
      q4_2024: 78500,
      probability: 25,
      description: 'Strong economic growth, increased infrastructure investment'
    },
    {
      scenario: 'Baseline',
      q1_2024: 66800,
      q2_2024: 68400,
      q3_2024: 70100,
      q4_2024: 72000,
      probability: 50,
      description: 'Moderate growth following current trends'
    },
    {
      scenario: 'Conservative',
      q1_2024: 65200,
      q2_2024: 66100,
      q3_2024: 67200,
      q4_2024: 68500,
      probability: 25,
      description: 'Economic headwinds, policy tightening measures'
    }
  ];

  return (
    <div className="mb-12">
      <h2 className="text-3xl font-bold text-gray-900 mb-6">Trend Forecasting & Market Outlook</h2>
      
      {/* Forecast Chart */}
      <Card className="chart-container mb-8">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-semibold text-gray-900">12-Month Price Forecast</h3>
          <div className="flex items-center space-x-2 text-sm text-gray-600">
            <CalendarIcon className="w-4 h-4" />
            <span>Updated: January 2024</span>
          </div>
        </div>
        
        <ResponsiveContainer width="100%" height={400}>
          <ComposedChart data={forecastData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis 
              dataKey="month" 
              tick={{ fontSize: 12 }}
              angle={-45}
              textAnchor="end"
              height={60}
            />
            <YAxis 
              yAxisId="price"
              orientation="left"
              tick={{ fontSize: 12 }}
              tickFormatter={(value) => `¥${(value / 1000).toFixed(0)}k`}
            />
            <YAxis 
              yAxisId="confidence"
              orientation="right"
              tick={{ fontSize: 12 }}
              tickFormatter={(value) => `${value}%`}
            />
            <Tooltip 
              formatter={(value, name) => {
                if (name === 'Predicted Price') return [`¥${value.toLocaleString()}`, name];
                if (name === 'Actual Price') return [`¥${value.toLocaleString()}`, name];
                return [`${value}%`, name];
              }}
            />
            <Legend />
            
            {/* Actual prices (historical) */}
            <Line 
              yAxisId="price"
              type="monotone" 
              dataKey="actual" 
              stroke="#10b981" 
              strokeWidth={3}
              name="Actual Price"
              connectNulls={false}
              dot={{ fill: '#10b981', strokeWidth: 2, r: 4 }}
            />
            
            {/* Predicted prices */}
            <Line 
              yAxisId="price"
              type="monotone" 
              dataKey="predicted" 
              stroke="#3b82f6" 
              strokeWidth={2}
              strokeDasharray="5 5"
              name="Predicted Price"
              dot={{ fill: '#3b82f6', strokeWidth: 2, r: 3 }}
            />
            
            {/* Confidence interval */}
            <Bar 
              yAxisId="confidence"
              dataKey="confidence" 
              fill="#f59e0b" 
              opacity={0.3}
              name="Confidence Level"
            />
          </ComposedChart>
        </ResponsiveContainer>
        
        <Alert 
          theme="info" 
          message="Forecast Methodology: Predictions based on historical trends, economic indicators, and machine learning models. Confidence levels decrease over time horizon."
          className="mt-4"
        />
      </Card>

      {/* Scenario Analysis */}
      <div className="mb-8">
        <h3 className="text-2xl font-semibold text-gray-900 mb-4">Scenario Analysis</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {scenarioData.map((scenario, index) => (
            <Card key={index} className={`hover-lift ${scenario.scenario === 'Baseline' ? 'ring-2 ring-primary-200' : ''}`}>
              <div className="flex items-center justify-between mb-3">
                <h4 className="text-lg font-semibold text-gray-900">{scenario.scenario}</h4>
                <div className="flex items-center space-x-1">
                  <span className="text-sm text-gray-600">{scenario.probability}%</span>
                  <div className={`w-2 h-2 rounded-full ${
                    scenario.scenario === 'Optimistic' ? 'bg-green-500' :
                    scenario.scenario === 'Baseline' ? 'bg-blue-500' : 'bg-orange-500'
                  }`}></div>
                </div>
              </div>
              
              <div className="space-y-3 mb-4">
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Q1 2024:</span>
                  <span className="font-medium">¥{scenario.q1_2024.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Q2 2024:</span>
                  <span className="font-medium">¥{scenario.q2_2024.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Q3 2024:</span>
                  <span className="font-medium">¥{scenario.q3_2024.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Q4 2024:</span>
                  <span className="font-medium">¥{scenario.q4_2024.toLocaleString()}</span>
                </div>
              </div>
              
              <p className="text-sm text-gray-600">{scenario.description}</p>
              
              {scenario.scenario === 'Baseline' && (
                <div className="mt-3 px-3 py-2 bg-primary-50 rounded-lg">
                  <span className="text-xs font-medium text-primary-700">Most Likely Scenario</span>
                </div>
              )}
            </Card>
          ))}
        </div>
      </div>

      {/* Key Insights and Recommendations */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="section-card">
          <div className="flex items-center space-x-2 mb-4">
            <TrendingUpIcon className="w-5 h-5 text-primary-600" />
            <h3 className="text-xl font-semibold text-gray-900">Key Forecast Insights</h3>
          </div>
          <div className="space-y-4">
            <div className="p-4 bg-green-50 rounded-lg">
              <h4 className="font-medium text-green-900 mb-2">Continued Growth Expected</h4>
              <p className="text-sm text-green-800">
                Baseline scenario projects 10.1% annual growth, driven by sustained demand and limited supply in prime areas.
              </p>
            </div>
            <div className="p-4 bg-blue-50 rounded-lg">
              <h4 className="font-medium text-blue-900 mb-2">Seasonal Patterns</h4>
              <p className="text-sm text-blue-800">
                Traditional spring and autumn peaks expected, with summer showing moderate activity levels.
              </p>
            </div>
            <div className="p-4 bg-orange-50 rounded-lg">
              <h4 className="font-medium text-orange-900 mb-2">Regional Variations</h4>
              <p className="text-sm text-orange-800">
                Central districts likely to outperform outer areas, with infrastructure development creating new hotspots.
              </p>
            </div>
          </div>
        </Card>

        <Card className="section-card">
          <div className="flex items-center space-x-2 mb-4">
            <TrendingUpIcon className="w-5 h-5 text-orange-600" />
            <h3 className="text-xl font-semibold text-gray-900">Investment Recommendations</h3>
          </div>
          <div className="space-y-4">
            <div>
              <h4 className="font-medium text-gray-900 mb-2">For Investors</h4>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Focus on emerging districts with infrastructure development</li>
                <li>• Consider luxury segment for premium returns</li>
                <li>• Monitor policy changes affecting foreign investment</li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium text-gray-900 mb-2">For Homebuyers</h4>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Act within Q1-Q2 2024 for better pricing</li>
                <li>• Consider outer ring areas for value opportunities</li>
                <li>• Secure financing early given rate environment</li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium text-gray-900 mb-2">Risk Management</h4>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Diversify across multiple districts</li>
                <li>• Monitor affordability metrics closely</li>
                <li>• Prepare for potential policy adjustments</li>
              </ul>
            </div>
          </div>
        </Card>
      </div>

      {/* Call to Action */}
      <Card className="section-card mt-8 text-center">
        <h3 className="text-xl font-semibold text-gray-900 mb-4">Stay Updated with Market Insights</h3>
        <p className="text-gray-600 mb-6">
          Get the latest Beijing housing market analysis and forecasts delivered to your inbox monthly.
        </p>
        <div className="flex justify-center space-x-4">
          <Button theme="primary" size="large">
            Subscribe to Updates
          </Button>
          <Button variant="outline" size="large">
            Download Full Report
          </Button>
        </div>
      </Card>
    </div>
  );
};

export default TrendForecasting;