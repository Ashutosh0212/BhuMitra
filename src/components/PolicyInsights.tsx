import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import {
  TrendingUp,
  AlertTriangle,
  MapPin,
  FileText,
  Users,
  Building2,
  BarChart3,
} from "lucide-react";

export function PolicyInsights() {
  const fraudTrendData = [
    { month: "Jan", cases: 12 },
    { month: "Feb", cases: 15 },
    { month: "Mar", cases: 10 },
    { month: "Apr", cases: 8 },
    { month: "May", cases: 6 },
    { month: "Jun", cases: 5 },
  ];

  const landUseData = [
    { name: "Residential", value: 45, color: "#3b82f6" },
    { name: "Commercial", value: 25, color: "#8b5cf6" },
    { name: "Agricultural", value: 20, color: "#10b981" },
    { name: "Industrial", value: 10, color: "#f59e0b" },
  ];

  const registrationData = [
    { district: "District A", transactions: 450 },
    { district: "District B", transactions: 380 },
    { district: "District C", transactions: 320 },
    { district: "District D", transactions: 290 },
    { district: "District E", transactions: 250 },
  ];

  const disputeData = [
    { category: "Boundary", count: 45 },
    { category: "Ownership", count: 38 },
    { category: "Documentation", count: 25 },
    { category: "Encroachment", count: 22 },
    { category: "Other", count: 15 },
  ];

  const metrics = [
    {
      label: "Total Transactions",
      value: "24,567",
      change: "+12.5%",
      trend: "up",
      icon: FileText,
      color: "bg-blue-500",
    },
    {
      label: "Fraud Cases Prevented",
      value: "342",
      change: "-23%",
      trend: "down",
      icon: AlertTriangle,
      color: "bg-emerald-500",
    },
    {
      label: "Active Disputes",
      value: "145",
      change: "-8%",
      trend: "down",
      icon: Users,
      color: "bg-yellow-500",
    },
    {
      label: "Documents Processed",
      value: "45,890",
      change: "+18%",
      trend: "up",
      icon: Building2,
      color: "bg-purple-500",
    },
  ];

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-xl flex items-center justify-center">
              <BarChart3 className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-gray-900">Policy & Planning Insights</h1>
              <p className="text-gray-600">
                AI-generated insights for urban and rural land governance
              </p>
            </div>
          </div>
        </div>

        {/* Hero Image */}
        <Card className="mb-6 overflow-hidden">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXRhJTIwYW5hbHl0aWNzJTIwZGFzaGJvYXJkfGVufDF8fHx8MTc2MTQwOTI0MHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Data analytics dashboard"
            className="w-full h-48 object-cover"
          />
        </Card>

        {/* Key Metrics */}
        <div className="grid md:grid-cols-4 gap-4 mb-6">
          {metrics.map((metric, index) => (
            <Card key={index} className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className={`w-12 h-12 ${metric.color} rounded-lg flex items-center justify-center`}>
                  <metric.icon className="w-6 h-6 text-white" />
                </div>
                <Badge
                  className={
                    metric.trend === "up"
                      ? "bg-emerald-100 text-emerald-700"
                      : "bg-blue-100 text-blue-700"
                  }
                >
                  {metric.change}
                </Badge>
              </div>
              <p className="text-sm text-gray-600 mb-1">{metric.label}</p>
              <p className="text-2xl text-gray-900">{metric.value}</p>
            </Card>
          ))}
        </div>

        <Tabs defaultValue="overview" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="fraud">Fraud Analysis</TabsTrigger>
            <TabsTrigger value="landuse">Land Use</TabsTrigger>
            <TabsTrigger value="disputes">Disputes</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <Card className="p-6">
                <h3 className="mb-4 text-gray-900">Monthly Transactions by District</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={registrationData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="district" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="transactions" fill="#3b82f6" />
                  </BarChart>
                </ResponsiveContainer>
              </Card>

              <Card className="p-6">
                <h3 className="mb-4 text-gray-900">Land Use Distribution</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={landUseData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={(entry) => `${entry.name}: ${entry.value}%`}
                      outerRadius={100}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {landUseData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </Card>
            </div>

            {/* Key Insights */}
            <Card className="p-6">
              <h3 className="mb-4 text-gray-900">AI-Generated Insights</h3>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="p-4 bg-blue-50 rounded-lg border-l-4 border-blue-500">
                  <div className="flex items-start gap-3">
                    <TrendingUp className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-gray-900 mb-1">Transaction Growth</h4>
                      <p className="text-sm text-gray-600">
                        Land transactions increased by 12.5% this quarter, primarily driven by residential demand in suburban areas.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-emerald-50 rounded-lg border-l-4 border-emerald-500">
                  <div className="flex items-start gap-3">
                    <AlertTriangle className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-gray-900 mb-1">Fraud Reduction</h4>
                      <p className="text-sm text-gray-600">
                        AI verification systems helped prevent 342 fraudulent transactions, a 23% reduction in fraud cases.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-purple-50 rounded-lg border-l-4 border-purple-500">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-purple-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-gray-900 mb-1">Hotspot Areas</h4>
                      <p className="text-sm text-gray-600">
                        District A shows highest transaction volume. Infrastructure development correlates with increased land activity.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-yellow-50 rounded-lg border-l-4 border-yellow-500">
                  <div className="flex items-start gap-3">
                    <FileText className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-gray-900 mb-1">Documentation Efficiency</h4>
                      <p className="text-sm text-gray-600">
                        AI document generation reduced processing time by 65%, with 45,890 documents auto-generated this month.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </TabsContent>

          {/* Fraud Analysis Tab */}
          <TabsContent value="fraud" className="space-y-6">
            <Card className="p-6">
              <h3 className="mb-4 text-gray-900">Fraud Detection Trends (Last 6 Months)</h3>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={fraudTrendData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="cases"
                    stroke="#ef4444"
                    strokeWidth={2}
                    name="Fraud Cases Detected"
                  />
                </LineChart>
              </ResponsiveContainer>
              <div className="mt-4 p-4 bg-emerald-50 rounded-lg">
                <p className="text-sm text-emerald-700">
                  ✓ AI systems showing 58% improvement in fraud detection. Cases trending downward due to enhanced verification.
                </p>
              </div>
            </Card>

            <div className="grid md:grid-cols-3 gap-4">
              <Card className="p-6">
                <h4 className="mb-2 text-gray-900">Common Fraud Types</h4>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li>• Fake title deeds (42%)</li>
                  <li>• Duplicate registrations (28%)</li>
                  <li>• Forged signatures (18%)</li>
                  <li>• Boundary manipulation (12%)</li>
                </ul>
              </Card>

              <Card className="p-6">
                <h4 className="mb-2 text-gray-900">AI Detection Rate</h4>
                <div className="text-4xl text-emerald-600 mb-2">94.3%</div>
                <p className="text-sm text-gray-600">
                  AI successfully identifies fraud before registration
                </p>
              </Card>

              <Card className="p-6">
                <h4 className="mb-2 text-gray-900">Prevention Value</h4>
                <div className="text-4xl text-blue-600 mb-2">₹84Cr</div>
                <p className="text-sm text-gray-600">
                  Estimated fraudulent value prevented
                </p>
              </Card>
            </div>
          </TabsContent>

          {/* Land Use Tab */}
          <TabsContent value="landuse" className="space-y-6">
            <Card className="p-6">
              <h3 className="mb-4 text-gray-900">Land Classification Analysis</h3>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={landUseData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={(entry) => `${entry.name}: ${entry.value}%`}
                        outerRadius={100}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        {landUseData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="space-y-4">
                  {landUseData.map((item, index) => (
                    <div key={index} className="p-4 border rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-gray-900">{item.name}</span>
                        <Badge style={{ backgroundColor: item.color, color: "white" }}>
                          {item.value}%
                        </Badge>
                      </div>
                      <p className="text-sm text-gray-600">
                        {index === 0 && "Highest demand, concentrated in urban cores"}
                        {index === 1 && "Growing in mixed-use development zones"}
                        {index === 2 && "Conversion to residential trending"}
                        {index === 3 && "Stable, mostly in peripheral areas"}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </Card>

            <Card className="p-6 bg-gradient-to-r from-indigo-50 to-purple-50 border-indigo-200">
              <h4 className="text-gray-900 mb-3">Planning Recommendations</h4>
              <ul className="space-y-2 text-sm text-gray-700">
                <li>• Consider rezoning 5% agricultural land near metro corridors for residential use</li>
                <li>• Increase commercial zone allocation in high-traffic areas by 3%</li>
                <li>• Implement green belt regulations to preserve 10% agricultural buffer zones</li>
                <li>• Fast-track approvals for mixed-use developments in transition zones</li>
              </ul>
            </Card>
          </TabsContent>

          {/* Disputes Tab */}
          <TabsContent value="disputes" className="space-y-6">
            <Card className="p-6">
              <h3 className="mb-4 text-gray-900">Dispute Categories</h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={disputeData} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis type="number" />
                  <YAxis dataKey="category" type="category" />
                  <Tooltip />
                  <Bar dataKey="count" fill="#f59e0b" />
                </BarChart>
              </ResponsiveContainer>
            </Card>

            <div className="grid md:grid-cols-2 gap-6">
              <Card className="p-6">
                <h4 className="mb-4 text-gray-900">Resolution Statistics</h4>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between mb-1">
                      <span className="text-sm text-gray-600">Resolved</span>
                      <span className="text-sm text-emerald-600">68%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-emerald-500 h-2 rounded-full" style={{ width: "68%" }}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between mb-1">
                      <span className="text-sm text-gray-600">In Progress</span>
                      <span className="text-sm text-blue-600">22%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-blue-500 h-2 rounded-full" style={{ width: "22%" }}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between mb-1">
                      <span className="text-sm text-gray-600">Pending</span>
                      <span className="text-sm text-yellow-600">10%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-yellow-500 h-2 rounded-full" style={{ width: "10%" }}></div>
                    </div>
                  </div>
                </div>
              </Card>

              <Card className="p-6">
                <h4 className="mb-4 text-gray-900">Average Resolution Time</h4>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Boundary Disputes</span>
                    <Badge variant="outline">45 days</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Ownership Issues</span>
                    <Badge variant="outline">62 days</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Documentation</span>
                    <Badge variant="outline">28 days</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Encroachment</span>
                    <Badge variant="outline">38 days</Badge>
                  </div>
                </div>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
