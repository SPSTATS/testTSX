import React, { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';
import { TrendingUp, TrendingDown, AlertTriangle, Award, BookOpen, Video, FileText, Target, Users, Calendar } from 'lucide-react';

const SalesPerformanceSystem = () => {
  const [currentWeek, setCurrentWeek] = useState(new Date().toISOString().slice(0, 10));
  const [selectedDM, setSelectedDM] = useState(null);
  const [activeTab, setActiveTab] = useState('dashboard');

  // Sample data - in real implementation, this would come from your database
  const [performanceData] = useState([
    { id: 1, name: "John Smith", eoCount: 45, weeklyTarget: 50, region: "North", experience: "Senior" },
    { id: 2, name: "Sarah Johnson", eoCount: 38, weeklyTarget: 50, region: "South", experience: "Mid" },
    { id: 3, name: "Mike Chen", eoCount: 52, weeklyTarget: 50, region: "East", experience: "Senior" },
    { id: 4, name: "Lisa Rodriguez", eoCount: 41, weeklyTarget: 50, region: "West", experience: "Junior" },
    { id: 5, name: "David Wilson", eoCount: 29, weeklyTarget: 50, region: "Central", experience: "Mid" },
    { id: 6, name: "Emily Davis", eoCount: 48, weeklyTarget: 50, region: "North", experience: "Senior" },
    { id: 7, name: "Ryan Martinez", eoCount: 35, weeklyTarget: 50, region: "South", experience: "Junior" },
    { id: 8, name: "Jennifer Lee", eoCount: 55, weeklyTarget: 50, region: "East", experience: "Senior" }
  ]);

  const [trainingContent] = useState([
    {
      id: 1,
      title: "Advanced Prospecting Techniques",
      type: "video",
      duration: "45 min",
      category: "Prospecting",
      targetArea: "eo_generation",
      description: "Learn advanced strategies for identifying and engaging high-quality prospects"
    },
    {
      id: 2,
      title: "Sales Call Planning Framework",
      type: "pdf",
      pages: 12,
      category: "Planning",
      targetArea: "eo_generation",
      description: "Comprehensive guide to structuring effective sales conversations"
    },
    {
      id: 3,
      title: "CRM Optimization for EO Tracking",
      type: "scorm",
      duration: "30 min",
      category: "Technology",
      targetArea: "efficiency",
      description: "Interactive module on maximizing CRM usage for better EO management"
    },
    {
      id: 4,
      title: "Time Management for Sales Professionals",
      type: "video",
      duration: "35 min",
      category: "Productivity",
      targetArea: "efficiency",
      description: "Strategies to increase daily EO generation through better time allocation"
    },
    {
      id: 5,
      title: "Pipeline Velocity Acceleration",
      type: "pdf",
      pages: 18,
      category: "Pipeline",
      targetArea: "eo_conversion",
      description: "Methods to move prospects through the pipeline more effectively"
    }
  ]);

  const calculateBenchmarks = () => {
    const topPerformer = Math.max(...performanceData.map(dm => dm.eoCount));
    const average = performanceData.reduce((sum, dm) => sum + dm.eoCount, 0) / performanceData.length;
    const threshold = topPerformer * 0.8; // 80% of top performer
    
    return { topPerformer, average, threshold };
  };

  const generateTriggers = (dm) => {
    const { topPerformer, average, threshold } = calculateBenchmarks();
    const triggers = [];
    
    if (dm.eoCount < threshold) {
      const deficitPercent = Math.round(((topPerformer - dm.eoCount) / topPerformer) * 100);
      triggers.push({
        type: 'performance_gap',
        severity: 'high',
        message: `Your EO count this week (${dm.eoCount}) is ${deficitPercent}% below the top performer (${topPerformer})`,
        recommendations: trainingContent.filter(content => content.targetArea === 'eo_generation')
      });
    }
    
    if (dm.eoCount < dm.weeklyTarget) {
      const targetDeficit = dm.weeklyTarget - dm.eoCount;
      triggers.push({
        type: 'target_miss',
        severity: 'medium',
        message: `You're ${targetDeficit} EOs short of your weekly target (${dm.weeklyTarget})`,
        recommendations: trainingContent.filter(content => content.category === 'Productivity' || content.category === 'Planning')
      });
    }
    
    if (dm.eoCount < average) {
      const belowAveragePercent = Math.round(((average - dm.eoCount) / average) * 100);
      triggers.push({
        type: 'below_average',
        severity: 'low',
        message: `Your performance is ${belowAveragePercent}% below team average (${Math.round(average)})`,
        recommendations: trainingContent.filter(content => content.targetArea === 'efficiency')
      });
    }
    
    return triggers;
  };

  const getPerformanceColor = (eoCount) => {
    const { topPerformer, threshold } = calculateBenchmarks();
    if (eoCount >= topPerformer * 0.9) return 'text-green-600';
    if (eoCount >= threshold) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getContentIcon = (type) => {
    switch(type) {
      case 'video': return <Video className="w-4 h-4" />;
      case 'pdf': return <FileText className="w-4 h-4" />;
      case 'scorm': return <BookOpen className="w-4 h-4" />;
      default: return <BookOpen className="w-4 h-4" />;
    }
  };

  const chartData = performanceData.map(dm => ({
    name: dm.name.split(' ')[0],
    eoCount: dm.eoCount,
    target: dm.weeklyTarget
  }));

  const pieData = [
    { name: 'Above Target', value: performanceData.filter(dm => dm.eoCount >= dm.weeklyTarget).length, color: '#10b981' },
    { name: 'Below Target', value: performanceData.filter(dm => dm.eoCount < dm.weeklyTarget).length, color: '#ef4444' }
  ];

  return (
    <div className="p-6 max-w-7xl mx-auto bg-gray-50 min-h-screen">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Sales Performance AI System</h1>
        <p className="text-gray-600">Monitor EO metrics, generate triggers, and recommend targeted training content</p>
      </div>

      {/* Navigation */}
      <div className="mb-6 border-b border-gray-200">
        <nav className="flex space-x-8">
          {['dashboard', 'individual', 'recommendations', 'analytics'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`py-2 px-1 border-b-2 font-medium text-sm capitalize transition-colors ${
                activeTab === tab
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              {tab}
            </button>
          ))}
        </nav>
      </div>

      {activeTab === 'dashboard' && (
        <div className="space-y-6">
          {/* Key Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-lg shadow-sm border">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total EOs This Week</p>
                  <p className="text-2xl font-bold text-gray-900">{performanceData.reduce((sum, dm) => sum + dm.eoCount, 0)}</p>
                </div>
                <Target className="h-8 w-8 text-blue-600" />
              </div>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-sm border">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Top Performer</p>
                  <p className="text-2xl font-bold text-green-600">{Math.max(...performanceData.map(dm => dm.eoCount))}</p>
                </div>
                <Award className="h-8 w-8 text-green-600" />
              </div>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-sm border">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Team Average</p>
                  <p className="text-2xl font-bold text-gray-900">{Math.round(calculateBenchmarks().average)}</p>
                </div>
                <Users className="h-8 w-8 text-gray-600" />
              </div>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-sm border">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Active Triggers</p>
                  <p className="text-2xl font-bold text-red-600">
                    {performanceData.reduce((count, dm) => count + generateTriggers(dm).length, 0)}
                  </p>
                </div>
                <AlertTriangle className="h-8 w-8 text-red-600" />
              </div>
            </div>
          </div>

          {/* Performance Chart */}
          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">EO Performance vs Target</h2>
            <ResponsiveContainer width="100%" height={400}>
              <BarChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="eoCount" fill="#3b82f6" name="Actual EOs" />
                <Bar dataKey="target" fill="#e5e7eb" name="Target" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Team Performance Summary */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-lg shadow-sm border">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Performance Distribution</h2>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    outerRadius={80}
                    dataKey="value"
                    label={({ name, value }) => `${name}: ${value}`}
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-sm border">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">DMs Needing Attention</h2>
              <div className="space-y-3">
                {performanceData
                  .filter(dm => generateTriggers(dm).length > 0)
                  .slice(0, 5)
                  .map(dm => (
                    <div key={dm.id} className="flex items-center justify-between p-3 bg-red-50 rounded-lg">
                      <div>
                        <p className="font-medium text-gray-900">{dm.name}</p>
                        <p className="text-sm text-gray-600">{dm.eoCount} EOs ({generateTriggers(dm).length} triggers)</p>
                      </div>
                      <button
                        onClick={() => {
                          setSelectedDM(dm);
                          setActiveTab('individual');
                        }}
                        className="text-blue-600 hover:text-blue-800 font-medium text-sm"
                      >
                        View Details
                      </button>
                    </div>
                  ))
                }
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'individual' && (
        <div className="space-y-6">
          {/* DM Selection */}
          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Select Sales Manager</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {performanceData.map(dm => (
                <button
                  key={dm.id}
                  onClick={() => setSelectedDM(dm)}
                  className={`p-3 text-left rounded-lg border transition-colors ${
                    selectedDM?.id === dm.id
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <p className="font-medium text-gray-900">{dm.name}</p>
                  <p className={`text-sm ${getPerformanceColor(dm.eoCount)}`}>
                    {dm.eoCount} EOs
                  </p>
                </button>
              ))}
            </div>
          </div>

          {selectedDM && (
            <>
              {/* Individual Performance */}
              <div className="bg-white p-6 rounded-lg shadow-sm border">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h2 className="text-xl font-semibold text-gray-900">{selectedDM.name}</h2>
                    <p className="text-gray-600">{selectedDM.region} Region • {selectedDM.experience} Level</p>
                  </div>
                  <div className="text-right">
                    <p className="text-3xl font-bold text-gray-900">{selectedDM.eoCount}</p>
                    <p className="text-sm text-gray-600">EOs This Week</p>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <p className="text-sm text-gray-600">Weekly Target</p>
                    <p className="text-lg font-semibold text-gray-900">{selectedDM.weeklyTarget}</p>
                  </div>
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <p className="text-sm text-gray-600">vs Top Performer</p>
                    <p className={`text-lg font-semibold ${getPerformanceColor(selectedDM.eoCount)}`}>
                      {selectedDM.eoCount - calculateBenchmarks().topPerformer > 0 ? '+' : ''}
                      {selectedDM.eoCount - calculateBenchmarks().topPerformer}
                    </p>
                  </div>
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <p className="text-sm text-gray-600">vs Team Average</p>
                    <p className={`text-lg font-semibold ${getPerformanceColor(selectedDM.eoCount)}`}>
                      {selectedDM.eoCount - Math.round(calculateBenchmarks().average) > 0 ? '+' : ''}
                      {selectedDM.eoCount - Math.round(calculateBenchmarks().average)}
                    </p>
                  </div>
                </div>
              </div>

              {/* AI-Generated Triggers */}
              <div className="bg-white p-6 rounded-lg shadow-sm border">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">AI-Generated Performance Triggers</h3>
                {generateTriggers(selectedDM).length > 0 ? (
                  <div className="space-y-4">
                    {generateTriggers(selectedDM).map((trigger, index) => (
                      <div key={index} className={`p-4 rounded-lg border-l-4 ${
                        trigger.severity === 'high' ? 'bg-red-50 border-red-500' :
                        trigger.severity === 'medium' ? 'bg-yellow-50 border-yellow-500' :
                        'bg-blue-50 border-blue-500'
                      }`}>
                        <div className="flex items-start">
                          <AlertTriangle className={`w-5 h-5 mt-1 mr-3 ${
                            trigger.severity === 'high' ? 'text-red-600' :
                            trigger.severity === 'medium' ? 'text-yellow-600' :
                            'text-blue-600'
                          }`} />
                          <div className="flex-1">
                            <p className="font-medium text-gray-900 mb-2">{trigger.message}</p>
                            <div className="mt-3">
                              <p className="text-sm font-medium text-gray-700 mb-2">Recommended Training:</p>
                              <div className="space-y-2">
                                {trigger.recommendations.slice(0, 2).map(rec => (
                                  <div key={rec.id} className="flex items-center space-x-3 p-2 bg-white rounded border">
                                    {getContentIcon(rec.type)}
                                    <div className="flex-1">
                                      <p className="text-sm font-medium text-gray-900">{rec.title}</p>
                                      <p className="text-xs text-gray-600">{rec.description}</p>
                                    </div>
                                    <button className="text-xs bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700">
                                      Assign
                                    </button>
                                  </div>
                                ))}
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <Award className="w-12 h-12 text-green-600 mx-auto mb-4" />
                    <p className="text-lg font-medium text-gray-900 mb-2">Excellent Performance!</p>
                    <p className="text-gray-600">No performance triggers detected. Keep up the great work!</p>
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      )}

      {activeTab === 'recommendations' && (
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Training Content Library</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {trainingContent.map(content => (
                <div key={content.id} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center space-x-2">
                      {getContentIcon(content.type)}
                      <span className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded uppercase">
                        {content.type}
                      </span>
                    </div>
                    <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded">
                      {content.category}
                    </span>
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2">{content.title}</h3>
                  <p className="text-sm text-gray-600 mb-3">{content.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-500">
                      {content.duration || `${content.pages} pages`}
                    </span>
                    <button className="text-sm bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700">
                      View Content
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'analytics' && (
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">System Analytics</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="text-center">
                <p className="text-2xl font-bold text-blue-600">
                  {performanceData.reduce((count, dm) => count + generateTriggers(dm).length, 0)}
                </p>
                <p className="text-sm text-gray-600">Total Triggers Generated</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-green-600">
                  {performanceData.filter(dm => generateTriggers(dm).length === 0).length}
                </p>
                <p className="text-sm text-gray-600">DMs Above Threshold</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-red-600">
                  {performanceData.filter(dm => generateTriggers(dm).some(t => t.severity === 'high')).length}
                </p>
                <p className="text-sm text-gray-600">High Priority Cases</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-purple-600">{trainingContent.length}</p>
                <p className="text-sm text-gray-600">Available Training Modules</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Future AI Enhancements</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h4 className="font-medium text-gray-900">Planned Features</h4>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                    <span>AI call analysis integration</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                    <span>Conversation sentiment scoring</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                    <span>Keyword usage analysis</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                    <span>Predictive performance modeling</span>
                  </li>
                </ul>
              </div>
              <div className="space-y-4">
                <h4 className="font-medium text-gray-900">Data Sources</h4>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                    <span>CRM EO count data ✓</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-yellow-600 rounded-full"></div>
                    <span>Call transcription analysis (planned)</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-yellow-600 rounded-full"></div>
                    <span>Email engagement metrics (planned)</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-yellow-600 rounded-full"></div>
                    <span>Training completion rates (planned)</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SalesPerformanceSystem;