import { useState } from "react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import {
  IndianRupee,
  TrendingUp,
  MapPin,
  Building,
  Sparkles,
  Download,
  Share2,
} from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from "recharts";

interface ValuationResult {
  estimatedValue: number;
  circleRate: number;
  marketRate: number;
  confidence: number;
  factors: {
    name: string;
    impact: string;
    score: number;
  }[];
}

export function ValuationCalculator() {
  const [formData, setFormData] = useState({
    surveyNumber: "",
    area: "",
    district: "",
    state: "",
    propertyType: "",
  });
  const [result, setResult] = useState<ValuationResult | null>(null);

  const comparableData = [
    { month: "May", value: 42 },
    { month: "Jun", value: 44 },
    { month: "Jul", value: 43 },
    { month: "Aug", value: 46 },
    { month: "Sep", value: 45 },
    { month: "Oct", value: 48 },
  ];

  const factorData = [
    { name: "Location", score: 85 },
    { name: "Infrastructure", score: 78 },
    { name: "Connectivity", score: 92 },
    { name: "Development", score: 70 },
  ];

  const handleCalculate = () => {
    // Simulate AI valuation
    const mockResult: ValuationResult = {
      estimatedValue: 4650000,
      circleRate: 4200000,
      marketRate: 4800000,
      confidence: 92,
      factors: [
        {
          name: "Location Premium",
          impact: "+15%",
          score: 85,
        },
        {
          name: "Metro Proximity (2km)",
          impact: "+12%",
          score: 92,
        },
        {
          name: "Infrastructure Development",
          impact: "+8%",
          score: 78,
        },
        {
          name: "Recent Market Trends",
          impact: "+5%",
          score: 75,
        },
      ],
    };

    setResult(mockResult);
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(value);
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-xl flex items-center justify-center">
              <IndianRupee className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-gray-900">AI Property Valuation</h1>
              <p className="text-gray-600">
                Fair market value estimation using AI and satellite analysis
              </p>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Input Form */}
          <div className="lg:col-span-1">
            <Card className="p-6">
              <h3 className="mb-4 text-gray-900">Property Details</h3>

              <div className="space-y-4">
                <div>
                  <Label htmlFor="surveyNumber">Survey Number</Label>
                  <Input
                    id="surveyNumber"
                    placeholder="e.g., 123/4A"
                    value={formData.surveyNumber}
                    onChange={(e) => handleInputChange("surveyNumber", e.target.value)}
                  />
                </div>

                <div>
                  <Label htmlFor="area">Area (sq ft)</Label>
                  <Input
                    id="area"
                    type="number"
                    placeholder="e.g., 2500"
                    value={formData.area}
                    onChange={(e) => handleInputChange("area", e.target.value)}
                  />
                </div>

                <div>
                  <Label htmlFor="district">District</Label>
                  <Input
                    id="district"
                    placeholder="Enter district"
                    value={formData.district}
                    onChange={(e) => handleInputChange("district", e.target.value)}
                  />
                </div>

                <div>
                  <Label htmlFor="state">State</Label>
                  <Input
                    id="state"
                    placeholder="Enter state"
                    value={formData.state}
                    onChange={(e) => handleInputChange("state", e.target.value)}
                  />
                </div>

                <div>
                  <Label htmlFor="propertyType">Property Type</Label>
                  <Select
                    value={formData.propertyType}
                    onValueChange={(value) => handleInputChange("propertyType", value)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="residential">Residential</SelectItem>
                      <SelectItem value="commercial">Commercial</SelectItem>
                      <SelectItem value="agricultural">Agricultural</SelectItem>
                      <SelectItem value="industrial">Industrial</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <Button onClick={handleCalculate} className="w-full" size="lg">
                  <Sparkles className="w-4 h-4 mr-2" />
                  Calculate Valuation
                </Button>
              </div>
            </Card>
          </div>

          {/* Results */}
          <div className="lg:col-span-2 space-y-6">
            {result ? (
              <>
                {/* Main Valuation */}
                <Card className="p-6">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-gray-900">Estimated Fair Market Value</h3>
                    <Badge className="bg-emerald-100 text-emerald-700">
                      {result.confidence}% Confidence
                    </Badge>
                  </div>

                  <div className="text-center mb-6">
                    <div className="text-4xl text-emerald-600 mb-2">
                      {formatCurrency(result.estimatedValue)}
                    </div>
                    <p className="text-gray-600">
                      Based on AI analysis of 47 comparable properties
                    </p>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4 mb-6">
                    <div className="p-4 bg-blue-50 rounded-lg">
                      <p className="text-sm text-gray-600 mb-1">Circle Rate</p>
                      <p className="text-xl text-gray-900">
                        {formatCurrency(result.circleRate)}
                      </p>
                    </div>
                    <div className="p-4 bg-purple-50 rounded-lg">
                      <p className="text-sm text-gray-600 mb-1">Market Rate (High)</p>
                      <p className="text-xl text-gray-900">
                        {formatCurrency(result.marketRate)}
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Button variant="outline" className="flex-1">
                      <Download className="w-4 h-4 mr-2" />
                      Download Report
                    </Button>
                    <Button variant="outline" className="flex-1">
                      <Share2 className="w-4 h-4 mr-2" />
                      Share
                    </Button>
                  </div>
                </Card>

                {/* Value Factors */}
                <Card className="p-6">
                  <h3 className="mb-4 text-gray-900">Valuation Factors</h3>
                  <div className="space-y-4">
                    {result.factors.map((factor, index) => (
                      <div key={index}>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-gray-700">{factor.name}</span>
                          <Badge variant="outline" className="text-emerald-600">
                            {factor.impact}
                          </Badge>
                        </div>
                        <Progress value={factor.score} className="h-2" />
                      </div>
                    ))}
                  </div>
                </Card>

                {/* Market Trends */}
                <Card className="p-6">
                  <h3 className="mb-4 text-gray-900">Market Trend (Last 6 Months)</h3>
                  <ResponsiveContainer width="100%" height={200}>
                    <LineChart data={comparableData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis />
                      <Tooltip
                        formatter={(value) => [`₹${value}L`, "Avg. Price"]}
                      />
                      <Line
                        type="monotone"
                        dataKey="value"
                        stroke="#10b981"
                        strokeWidth={2}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                  <div className="flex items-center gap-2 mt-4 text-sm">
                    <TrendingUp className="w-4 h-4 text-emerald-600" />
                    <span className="text-gray-600">
                      Market showing steady growth of ~12% over last 6 months
                    </span>
                  </div>
                </Card>

                {/* Location Factors */}
                <Card className="p-6">
                  <h3 className="mb-4 text-gray-900">Location Analysis</h3>
                  <ResponsiveContainer width="100%" height={250}>
                    <BarChart data={factorData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis />
                      <Tooltip />
                      <Bar dataKey="score" fill="#10b981" />
                    </BarChart>
                  </ResponsiveContainer>
                </Card>

                {/* Additional Insights */}
                <Card className="p-6 bg-gradient-to-r from-emerald-50 to-teal-50 border-emerald-200">
                  <div className="flex items-start gap-3">
                    <Sparkles className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-gray-900 mb-2">AI Insights</h4>
                      <ul className="text-sm text-gray-700 space-y-2">
                        <li>• Property is in high-demand residential area</li>
                        <li>• Upcoming metro station within 2km (completion 2026)</li>
                        <li>• Infrastructure development score: 78/100</li>
                        <li>• 23% appreciation potential in next 2 years</li>
                        <li>• Stamp duty: ~{formatCurrency(result.estimatedValue * 0.05)}</li>
                      </ul>
                    </div>
                  </div>
                </Card>
              </>
            ) : (
              <Card className="p-12 text-center">
                <IndianRupee className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="mb-2 text-gray-900">AI Valuation Calculator</h3>
                <p className="text-gray-600 mb-4">
                  Enter property details to get an AI-powered fair market valuation
                </p>
                <div className="grid md:grid-cols-3 gap-4 max-w-2xl mx-auto">
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <MapPin className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                    <p className="text-sm text-gray-600">Location Analysis</p>
                  </div>
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <Building className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                    <p className="text-sm text-gray-600">Comparable Sales</p>
                  </div>
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <TrendingUp className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                    <p className="text-sm text-gray-600">Market Trends</p>
                  </div>
                </div>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
