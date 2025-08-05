import React from 'react';
import { Card, Table, Tag, Progress } from 'tdesign-react';
import { TrendingUpIcon, TrendingDownIcon, MinusIcon } from 'tdesign-icons-react';

const MarketAnalysis: React.FC = () => {
  // Market indicators data
  const marketIndicators = [
    {
      indicator: 'Price-to-Income Ratio',
      current: 28.5,
      benchmark: 25.0,
      trend: 'up',
      status: 'warning',
      description: 'Above healthy benchmark'
    },
    {
      indicator: 'Inventory Months',
      current: 8.2,
      benchmark: 6.0,
      trend: 'down',
      status: 'success',
      description: 'Improving supply balance'
    },
    {
      indicator: 'Mortgage Rate',
      current: 4.35,
      benchmark: 4.50,
      trend: 'down',
      status: 'success',
      description: 'Favorable lending conditions'
    },
    {
      indicator: 'Construction Permits',
      current: 15420,
      benchmark: 18000,
      trend: 'up',
      status: 'warning',
      description: 'Below target supply'
    }
  ];

  // District performance data
  const districtPerformance = [
    {
      district: 'Dongcheng',
      avgPrice: 89500,
      monthlyChange: 2.1,
      yearlyChange: 12.5,
      liquidity: 'High',
      investment: 'Premium'
    },
    {
      district: 'Xicheng',
      avgPrice: 92300,
      monthlyChange: 1.8,
      yearlyChange: 11.8,
      liquidity: 'High',
      investment: 'Premium'
    },
    {
      district: 'Chaoyang',
      avgPrice: 68200,
      monthlyChange: 1.2,
      yearlyChange: 8.2,
      liquidity: 'Medium',
      investment: 'Growth'
    },
    {
      district: 'Haidian',
      avgPrice: 71800,
      monthlyChange: 1.5,
      yearlyChange: 9.1,
      liquidity: 'High',
      investment: 'Growth'
    },
    {
      district: 'Fengtai',
      avgPrice: 52400,
      monthlyChange: 0.8,
      yearlyChange: 6.8,
      liquidity: 'Medium',
      investment: 'Value'
    },
    {
      district: 'Shijingshan',
      avgPrice: 48900,
      monthlyChange: 0.6,
      yearlyChange: 5.9,
      liquidity: 'Low',
      investment: 'Value'
    }
  ];

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'up':
        return <TrendingUpIcon className="w-4 h-4 text-red-500" />;
      case 'down':
        return <TrendingDownIcon className="w-4 h-4 text-green-500" />;
      default:
        return <MinusIcon className="w-4 h-4 text-gray-500" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'success':
        return 'success';
      case 'warning':
        return 'warning';
      case 'error':
        return 'danger';
      default:
        return 'default';
    }
  };

  const getInvestmentColor = (investment: string) => {
    switch (investment) {
      case 'Premium':
        return 'primary';
      case 'Growth':
        return 'success';
      case 'Value':
        return 'warning';
      default:
        return 'default';
    }
  };

  const columns = [
    {
      colKey: 'district',
      title: 'District',
      width: 120,
    },
    {
      colKey: 'avgPrice',
      title: 'Avg Price (¥/m²)',
      width: 140,
      cell: ({ row }: any) => `¥${row.avgPrice.toLocaleString()}`,
    },
    {
      colKey: 'monthlyChange',
      title: 'Monthly Change',
      width: 120,
      cell: ({ row }: any) => (
        <span className={row.monthlyChange > 0 ? 'text-red-600' : 'text-green-600'}>
          {row.monthlyChange > 0 ? '+' : ''}{row.monthlyChange}%
        </span>
      ),
    },
    {
      colKey: 'yearlyChange',
      title: 'Yearly Change',
      width: 120,
      cell: ({ row }: any) => (
        <span className={row.yearlyChange > 0 ? 'text-red-600' : 'text-green-600'}>
          {row.yearlyChange > 0 ? '+' : ''}{row.yearlyChange}%
        </span>
      ),
    },
    {
      colKey: 'liquidity',
      title: 'Liquidity',
      width: 100,
      cell: ({ row }: any) => (
        <Tag 
          theme={row.liquidity === 'High' ? 'success' : row.liquidity === 'Medium' ? 'warning' : 'default'}
          variant="light"
        >
          {row.liquidity}
        </Tag>
      ),
    },
    {
      colKey: 'investment',
      title: 'Investment Grade',
      width: 130,
      cell: ({ row }: any) => (
        <Tag theme={getInvestmentColor(row.investment)} variant="light">
          {row.investment}
        </Tag>
      ),
    },
  ];

  return (
    <div className="mb-12">
      <h2 className="text-3xl font-bold text-gray-900 mb-6">Market Analysis</h2>
      
      {/* Market Health Indicators */}
      <div className="mb-8">
        <h3 className="text-2xl font-semibold text-gray-900 mb-4">Market Health Indicators</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {marketIndicators.map((indicator, index) => (
            <Card key={index} className="hover-lift">
              <div className="flex items-center justify-between mb-3">
                <h4 className="text-lg font-medium text-gray-900">{indicator.indicator}</h4>
                {getTrendIcon(indicator.trend)}
              </div>
              
              <div className="flex items-center space-x-4 mb-3">
                <div className="text-2xl font-bold text-gray-900">
                  {typeof indicator.current === 'number' && indicator.current < 100 
                    ? indicator.current.toFixed(1) 
                    : indicator.current.toLocaleString()}
                  {indicator.indicator.includes('Rate') ? '%' : ''}
                </div>
                <Tag theme={getStatusColor(indicator.status)} variant="light">
                  {indicator.status === 'success' ? 'Healthy' : 'Monitor'}
                </Tag>
              </div>
              
              <div className="mb-3">
                <div className="flex justify-between text-sm text-gray-600 mb-1">
                  <span>Current</span>
                  <span>Benchmark: {indicator.benchmark}</span>
                </div>
                <Progress 
                  percentage={Math.min((indicator.current / indicator.benchmark) * 100, 100)}
                />
              </div>
              
              <p className="text-sm text-gray-600">{indicator.description}</p>
            </Card>
          ))}
        </div>
      </div>

      {/* District Performance Table */}
      <div className="mb-8">
        <h3 className="text-2xl font-semibold text-gray-900 mb-4">District Performance Analysis</h3>
        <Card className="section-card">
          <Table
            data={districtPerformance}
            columns={columns}
            rowKey="district"
            bordered
            hover
            size="medium"
            className="w-full"
          />
        </Card>
      </div>

      {/* Market Insights */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="section-card">
          <h3 className="text-xl font-semibold text-gray-900 mb-4">Key Market Drivers</h3>
          <div className="space-y-4">
            <div className="flex items-start space-x-3">
              <div className="w-2 h-2 bg-primary-500 rounded-full mt-2 flex-shrink-0"></div>
              <div>
                <h4 className="font-medium text-gray-900">Infrastructure Development</h4>
                <p className="text-sm text-gray-600">New subway lines and transportation hubs driving demand in outer districts</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <div className="w-2 h-2 bg-primary-500 rounded-full mt-2 flex-shrink-0"></div>
              <div>
                <h4 className="font-medium text-gray-900">Policy Support</h4>
                <p className="text-sm text-gray-600">Government initiatives supporting first-time homebuyers and talent retention</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <div className="w-2 h-2 bg-primary-500 rounded-full mt-2 flex-shrink-0"></div>
              <div>
                <h4 className="font-medium text-gray-900">Economic Growth</h4>
                <p className="text-sm text-gray-600">Strong GDP growth and employment rates supporting housing demand</p>
              </div>
            </div>
          </div>
        </Card>

        <Card className="section-card">
          <h3 className="text-xl font-semibold text-gray-900 mb-4">Risk Factors</h3>
          <div className="space-y-4">
            <div className="flex items-start space-x-3">
              <div className="w-2 h-2 bg-orange-500 rounded-full mt-2 flex-shrink-0"></div>
              <div>
                <h4 className="font-medium text-gray-900">Affordability Concerns</h4>
                <p className="text-sm text-gray-600">Rising price-to-income ratios may limit market accessibility</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <div className="w-2 h-2 bg-orange-500 rounded-full mt-2 flex-shrink-0"></div>
              <div>
                <h4 className="font-medium text-gray-900">Supply Constraints</h4>
                <p className="text-sm text-gray-600">Limited land availability in prime locations affecting new development</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <div className="w-2 h-2 bg-orange-500 rounded-full mt-2 flex-shrink-0"></div>
              <div>
                <h4 className="font-medium text-gray-900">Regulatory Changes</h4>
                <p className="text-sm text-gray-600">Potential policy adjustments could impact market dynamics</p>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default MarketAnalysis;