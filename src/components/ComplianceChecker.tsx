import { useState } from "react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import {
  Shield,
  CheckCircle,
  AlertTriangle,
  XCircle,
  FileCheck,
  Scale,
  Building2,
  Sparkles,
} from "lucide-react";

interface ComplianceCheck {
  category: string;
  status: "passed" | "warning" | "failed";
  items: {
    name: string;
    status: "passed" | "warning" | "failed";
    description: string;
  }[];
}

export function ComplianceChecker() {
  const [surveyNumber, setSurveyNumber] = useState("");
  const [results, setResults] = useState<ComplianceCheck[] | null>(null);
  const [overallScore, setOverallScore] = useState(0);

  const handleCheck = () => {
    // Simulate compliance check
    const mockResults: ComplianceCheck[] = [
      {
        category: "Ownership & Title",
        status: "passed",
        items: [
          {
            name: "Title Deed Verification",
            status: "passed",
            description: "Title deed is clear and registered properly",
          },
          {
            name: "Ownership Chain",
            status: "passed",
            description: "Complete ownership history verified - 3 transfers",
          },
          {
            name: "Encumbrance Certificate",
            status: "passed",
            description: "No encumbrances found in last 30 years",
          },
          {
            name: "Legal Disputes",
            status: "passed",
            description: "No pending litigation or disputes",
          },
        ],
      },
      {
        category: "Zoning & Land Use",
        status: "passed",
        items: [
          {
            name: "Master Plan Compliance",
            status: "passed",
            description: "Property aligns with Master Plan 2035 - R-2 Zone",
          },
          {
            name: "Land Use Classification",
            status: "passed",
            description: "Residential use permitted as per zoning",
          },
          {
            name: "FAR/FSI Limits",
            status: "passed",
            description: "Floor Area Ratio within permissible limits",
          },
          {
            name: "Building Bylaws",
            status: "warning",
            description: "Minor setback variance - requires NOC",
          },
        ],
      },
      {
        category: "Documentation",
        status: "warning",
        items: [
          {
            name: "Sale Deed",
            status: "passed",
            description: "Registered and verified",
          },
          {
            name: "Property Tax Receipts",
            status: "passed",
            description: "All dues cleared up to Oct 2025",
          },
          {
            name: "Conversion Certificate",
            status: "warning",
            description: "Agricultural to residential conversion pending approval",
          },
          {
            name: "Occupancy Certificate",
            status: "passed",
            description: "OC obtained and valid",
          },
        ],
      },
      {
        category: "Survey & Boundaries",
        status: "passed",
        items: [
          {
            name: "Survey Number Verification",
            status: "passed",
            description: "Survey number matches revenue records",
          },
          {
            name: "Boundary Demarcation",
            status: "passed",
            description: "GPS verified boundaries - no encroachment",
          },
          {
            name: "Area Measurement",
            status: "passed",
            description: "Measured area matches registered documents",
          },
          {
            name: "Adjacent Property Issues",
            status: "passed",
            description: "No boundary disputes with neighbors",
          },
        ],
      },
      {
        category: "Regulatory Approvals",
        status: "passed",
        items: [
          {
            name: "Municipal Approvals",
            status: "passed",
            description: "All required approvals obtained",
          },
          {
            name: "Environmental Clearance",
            status: "passed",
            description: "Not required for this property type",
          },
          {
            name: "Fire Safety NOC",
            status: "passed",
            description: "NOC obtained and valid",
          },
          {
            name: "Water Connection",
            status: "passed",
            description: "Legal water connection approved",
          },
        ],
      },
    ];

    setResults(mockResults);
    
    // Calculate overall score
    const totalItems = mockResults.reduce((sum, cat) => sum + cat.items.length, 0);
    const passedItems = mockResults.reduce(
      (sum, cat) => sum + cat.items.filter((item) => item.status === "passed").length,
      0
    );
    setOverallScore(Math.round((passedItems / totalItems) * 100));
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "passed":
        return <CheckCircle className="w-5 h-5 text-emerald-600" />;
      case "warning":
        return <AlertTriangle className="w-5 h-5 text-yellow-600" />;
      case "failed":
        return <XCircle className="w-5 h-5 text-red-600" />;
      default:
        return null;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "passed":
        return (
          <Badge className="bg-emerald-100 text-emerald-700">
            <CheckCircle className="w-3 h-3 mr-1" />
            Passed
          </Badge>
        );
      case "warning":
        return (
          <Badge className="bg-yellow-100 text-yellow-700">
            <AlertTriangle className="w-3 h-3 mr-1" />
            Warning
          </Badge>
        );
      case "failed":
        return (
          <Badge className="bg-red-100 text-red-700">
            <XCircle className="w-3 h-3 mr-1" />
            Failed
          </Badge>
        );
      default:
        return null;
    }
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-xl flex items-center justify-center">
              <Shield className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-gray-900">AI Compliance Checker</h1>
              <p className="text-gray-600">
                Comprehensive regulatory and legal compliance verification
              </p>
            </div>
          </div>
        </div>

        {/* Search Input */}
        <Card className="p-6 mb-6">
          <div className="flex gap-4">
            <div className="flex-1">
              <Label htmlFor="survey">Survey Number / Property ID</Label>
              <Input
                id="survey"
                placeholder="e.g., 123/4A"
                value={surveyNumber}
                onChange={(e) => setSurveyNumber(e.target.value)}
              />
            </div>
            <div className="flex items-end">
              <Button onClick={handleCheck} size="lg">
                <Sparkles className="w-4 h-4 mr-2" />
                Run Compliance Check
              </Button>
            </div>
          </div>
        </Card>

        {results ? (
          <>
            {/* Overall Score */}
            <Card className="p-6 mb-6 bg-gradient-to-r from-blue-50 to-indigo-50">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h2 className="text-gray-900 mb-1">Overall Compliance Score</h2>
                  <p className="text-gray-600">
                    Based on {results.reduce((sum, cat) => sum + cat.items.length, 0)} checks across {results.length} categories
                  </p>
                </div>
                <div className="text-right">
                  <div className="text-5xl text-blue-600 mb-1">{overallScore}%</div>
                  <Badge
                    className={
                      overallScore >= 90
                        ? "bg-emerald-100 text-emerald-700"
                        : overallScore >= 70
                        ? "bg-yellow-100 text-yellow-700"
                        : "bg-red-100 text-red-700"
                    }
                  >
                    {overallScore >= 90 ? "Excellent" : overallScore >= 70 ? "Good" : "Needs Attention"}
                  </Badge>
                </div>
              </div>
              <Progress value={overallScore} className="h-3" />
            </Card>

            {/* Category Stats */}
            <div className="grid md:grid-cols-5 gap-4 mb-6">
              {results.map((category, index) => (
                <Card key={index} className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    {getStatusIcon(category.status)}
                    <span className="text-2xl text-gray-900">
                      {category.items.filter((item) => item.status === "passed").length}/
                      {category.items.length}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600">{category.category}</p>
                </Card>
              ))}
            </div>

            {/* Detailed Results */}
            <Tabs defaultValue="0" className="w-full">
              <TabsList className="w-full grid grid-cols-5">
                {results.map((category, index) => (
                  <TabsTrigger key={index} value={index.toString()} className="flex items-center gap-2">
                    {getStatusIcon(category.status)}
                    <span className="hidden lg:inline">{category.category}</span>
                  </TabsTrigger>
                ))}
              </TabsList>

              {results.map((category, catIndex) => (
                <TabsContent key={catIndex} value={catIndex.toString()}>
                  <Card className="p-6">
                    <div className="flex items-center justify-between mb-6">
                      <h3 className="text-gray-900">{category.category}</h3>
                      {getStatusBadge(category.status)}
                    </div>

                    <div className="space-y-4">
                      {category.items.map((item, itemIndex) => (
                        <div
                          key={itemIndex}
                          className={`p-4 rounded-lg border-2 ${
                            item.status === "passed"
                              ? "border-emerald-200 bg-emerald-50"
                              : item.status === "warning"
                              ? "border-yellow-200 bg-yellow-50"
                              : "border-red-200 bg-red-50"
                          }`}
                        >
                          <div className="flex items-start gap-3">
                            {getStatusIcon(item.status)}
                            <div className="flex-1">
                              <div className="flex items-center justify-between mb-2">
                                <h4 className="text-gray-900">{item.name}</h4>
                                {getStatusBadge(item.status)}
                              </div>
                              <p className="text-sm text-gray-600">{item.description}</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </Card>
                </TabsContent>
              ))}
            </Tabs>

            {/* Action Items */}
            <Card className="p-6 mt-6">
              <h3 className="mb-4 text-gray-900">Required Actions</h3>
              <div className="space-y-3">
                {results
                  .flatMap((cat) =>
                    cat.items
                      .filter((item) => item.status !== "passed")
                      .map((item) => ({
                        category: cat.category,
                        ...item,
                      }))
                  )
                  .map((item, index) => (
                    <div key={index} className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                      <AlertTriangle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                      <div className="flex-1">
                        <p className="text-gray-900 mb-1">{item.name}</p>
                        <p className="text-sm text-gray-600">{item.description}</p>
                        <Badge variant="outline" className="mt-2">
                          {item.category}
                        </Badge>
                      </div>
                      <Button variant="outline" size="sm">
                        Resolve
                      </Button>
                    </div>
                  ))}
                {results.flatMap((cat) => cat.items).every((item) => item.status === "passed") && (
                  <div className="text-center py-6">
                    <CheckCircle className="w-12 h-12 text-emerald-600 mx-auto mb-3" />
                    <p className="text-emerald-700">All compliance checks passed! ✓</p>
                  </div>
                )}
              </div>
            </Card>

            {/* Download Report */}
            <div className="flex gap-4 mt-6">
              <Button className="flex-1" size="lg">
                <FileCheck className="w-4 h-4 mr-2" />
                Download Compliance Report
              </Button>
              <Button variant="outline" className="flex-1" size="lg">
                <Scale className="w-4 h-4 mr-2" />
                Get Legal Review
              </Button>
            </div>
          </>
        ) : (
          <Card className="p-12 text-center">
            <Shield className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="mb-2 text-gray-900">AI Compliance Verification</h3>
            <p className="text-gray-600 mb-6">
              Enter a survey number to run comprehensive compliance checks
            </p>
            <div className="grid md:grid-cols-3 gap-4 max-w-3xl mx-auto">
              <div className="p-4 bg-gray-50 rounded-lg">
                <FileCheck className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                <p className="text-sm text-gray-600">Document Verification</p>
              </div>
              <div className="p-4 bg-gray-50 rounded-lg">
                <Scale className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                <p className="text-sm text-gray-600">Legal Compliance</p>
              </div>
              <div className="p-4 bg-gray-50 rounded-lg">
                <Building2 className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                <p className="text-sm text-gray-600">Zoning Regulations</p>
              </div>
            </div>
          </Card>
        )}
      </div>
    </div>
  );
}
