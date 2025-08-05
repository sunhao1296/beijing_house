import React from 'react';
import { Card, Tabs } from 'tdesign-react';
import { LineChart, Line, AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const { TabPanel } = Tabs;

// Sample data for Beijing housing prices
const priceData = [
  { month: 'Jan 2023', price: 58420, volume: 12500, newSupply: 8200 },
  { month: 'Feb 2023', price: 59180, volume: 11800, newSupply: 7900 },
  { month: 'Mar 2023', price: 60250, volume: 13200, newSupply: 9100 },
  { month: 'Apr 2023', price: 61100, volume: 14500, newSupply: 8800 },
  { month: 'May 2023', price: 61850, volume: 15200, newSupply: 9500 },
  { month: 'Jun 2023', price: 62400, volume: 14800, newSupply: 8600 },
  { month: 'Jul 2023', price: 63200, volume: 16100, newSupply: 10200 },
  { month: 'Aug 2023', price: 63850, volume: 15800, newSupply: 9800 },
  { month: 'Sep 2023', price: 64200, volume: 16500, newSupply: 10500 },
  { month: 'Oct 2023', price: 64800, volume: 17200, newSupply: 11000 },
  { month: 'Nov 2023', price: 65100, volume: 16800, newSupply: 10200 },
  { month: 'Dec 2023', price: 65420, volume: 17500, newSupply: 11200 }
];

const districtData = [
  { district: 'Dongcheng', avgPrice: 89500, growth: 12.5 },
  { district: 'Xicheng', avgPrice: 92300, growth: 11.8 },
  { district: 'Chaoyang', avgPrice: 68200, growth: 8.2 },
  { district: 'Haidian', avgPrice: 71800, growth: 9.1 },
  { district: 'Fengtai', avgPrice: 52400, growth: 6.8 },
  { district: 'Shijingshan', avgPrice: 48900, growth: 5.9 }
];

const propertyTypeData = [
  { name: 'Apartments', value: 45, color: '#3b82f6' },
  { name: 'Villas', value: 15, color: '#10b981' },
  { name: 'Townhouses', value: 25, color: '#f59e0b' },
  { name: 'Commercial', value: 15, color: '#ef4444' }
];

const DataVisualization: React.FC = () => {
  return (
    <div className="mb-12">
      <h2 className="text-3xl font-bold text-gray-900 mb-6">Data Visualization Dashboard</h2>
      
      <Tabs defaultValue="trends" className="w-full">
        <TabPanel value="trends" label="Price Trends">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Price Trend Chart */}
            <Card className="chart-container">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Average Price Trend</h3>
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={priceData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis 
                    dataKey="month" 
                    tick={{ fontSize: 12 }}
                    angle={-45}
                    textAnchor="end"
                    height={60}
                  />
                  <YAxis 
                    tick={{ fontSize: 12 }}
                    tickFormatter={(value) => `¥${(value / 1000).toFixed(0)}k`}
                  />
                  <Tooltip 
                    formatter={(value) => [`¥${value.toLocaleString()}`, 'Price per m²']}
                    labelStyle={{ color: '#374151' }}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="price" 
                    stroke="#3b82f6" 
                    fill="url(#priceGradient)" 
                    strokeWidth={2}
                  />
                  <defs>
                    <linearGradient id="priceGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.05}/>
                    </linearGradient>
                  </defs>
                </AreaChart>
              </ResponsiveContainer>
            </Card>

            {/* Volume Chart */}
            <Card className="chart-container">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Transaction Volume</h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={priceData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis 
                    dataKey="month" 
                    tick={{ fontSize: 12 }}
                    angle={-45}
                    textAnchor="end"
                    height={60}
                  />
                  <YAxis 
                    tick={{ fontSize: 12 }}
                    tickFormatter={(value) => `${(value / 1000).toFixed(0)}k`}
                  />
                  <Tooltip 
                    formatter={(value) => [`${value.toLocaleString()} units`, 'Volume']}
                  />
                  <Bar dataKey="volume" fill="#10b981" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </Card>
          </div>
        </TabPanel>

        <TabPanel value="districts" label="District Analysis">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* District Prices */}
            <Card className="chart-container">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Average Prices by District</h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={districtData} layout="horizontal">
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis 
                    type="number" 
                    tick={{ fontSize: 12 }}
                    tickFormatter={(value) => `¥${(value / 1000).toFixed(0)}k`}
                  />
                  <YAxis type="category" dataKey="district" tick={{ fontSize: 12 }} width={80} />
                  <Tooltip 
                    formatter={(value) => [`¥${value.toLocaleString()}`, 'Avg Price per m²']}
                  />
                  <Bar dataKey="avgPrice" fill="#f59e0b" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </Card>

            {/* Growth Rates */}
            <Card className="chart-container">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Price Growth by District</h3>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={districtData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis 
                    dataKey="district" 
                    tick={{ fontSize: 12 }}
                    angle={-45}
                    textAnchor="end"
                    height={60}
                  />
                  <YAxis 
                    tick={{ fontSize: 12 }}
                    tickFormatter={(value) => `${value}%`}
                  />
                  <Tooltip 
                    formatter={(value) => [`${value}%`, 'Growth Rate']}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="growth" 
                    stroke="#ef4444" 
                    strokeWidth={3}
                    dot={{ fill: '#ef4444', strokeWidth: 2, r: 6 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </Card>
          </div>
        </TabPanel>

        <TabPanel value="composition" label="Market Composition">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Property Type Distribution */}
            <Card className="chart-container">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Property Type Distribution</h3>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={propertyTypeData}
                    cx="50%"
                    cy="50%"
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="value"
                    label={({ name, value }) => `${name}: ${value}%`}
                  >
                    {propertyTypeData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => [`${value}%`, 'Market Share']} />
                </PieChart>
              </ResponsiveContainer>
            </Card>

            {/* Supply vs Demand */}
            <Card className="chart-container">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Supply vs Transaction Volume</h3>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={priceData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis 
                    dataKey="month" 
                    tick={{ fontSize: 12 }}
                    angle={-45}
                    textAnchor="end"
                    height={60}
                  />
                  <YAxis 
                    tick={{ fontSize: 12 }}
                    tickFormatter={(value) => `${(value / 1000).toFixed(0)}k`}
                  />
                  <Tooltip />
                  <Legend />
                  <Line 
                    type="monotone" 
                    dataKey="volume" 
                    stroke="#3b82f6" 
                    strokeWidth={2}
                    name="Transaction Volume"
                  />
                  <Line 
                    type="monotone" 
                    dataKey="newSupply" 
                    stroke="#10b981" 
                    strokeWidth={2}
                    name="New Supply"
                  />
                </LineChart>
              </ResponsiveContainer>
            </Card>
          </div>
        </TabPanel>
      </Tabs>
    </div>
  );
};

export default DataVisualization;