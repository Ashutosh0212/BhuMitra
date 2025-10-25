import { useState } from "react";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { UploadDocument } from "./components/UploadDocument";
import { SearchLand } from "./components/SearchLand";
import { Dashboard } from "./components/Dashboard";
import { AIAssistant } from "./components/AIAssistant";
import { GeospatialView } from "./components/GeospatialView";
import { DocumentGenerator } from "./components/DocumentGenerator";
import { ValuationCalculator } from "./components/ValuationCalculator";
import { ComplianceChecker } from "./components/ComplianceChecker";
import { PolicyInsights } from "./components/PolicyInsights";

export default function App() {
  const [activeTab, setActiveTab] = useState("home");

  const handleGetStarted = () => {
    setActiveTab("ai-assistant");
  };

  return (
    <div className="min-h-screen bg-white">
      <Header activeTab={activeTab} onTabChange={setActiveTab} />
      
      {activeTab === "home" && <Hero onGetStarted={handleGetStarted} />}
      {activeTab === "ai-assistant" && <AIAssistant />}
      {activeTab === "upload" && <UploadDocument />}
      {activeTab === "search" && <SearchLand />}
      {activeTab === "geospatial" && <GeospatialView />}
      {activeTab === "documents" && <DocumentGenerator />}
      {activeTab === "valuation" && <ValuationCalculator />}
      {activeTab === "compliance" && <ComplianceChecker />}
      {activeTab === "insights" && <PolicyInsights />}
      {activeTab === "dashboard" && <Dashboard />}

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 mt-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <h3 className="mb-4">Bhoomitra</h3>
              <p className="text-gray-400">
                Empowering land buyers with verified history and legal information.
              </p>
            </div>
            <div>
              <h4 className="mb-4">Platform</h4>
              <ul className="space-y-2 text-gray-400">
                <li><button onClick={() => setActiveTab("ai-assistant")} className="hover:text-white">AI Assistant</button></li>
                <li><button onClick={() => setActiveTab("upload")} className="hover:text-white">Upload Documents</button></li>
                <li><button onClick={() => setActiveTab("search")} className="hover:text-white">Search Records</button></li>
                <li><button onClick={() => setActiveTab("geospatial")} className="hover:text-white">Map View</button></li>
              </ul>
            </div>
            <div>
              <h4 className="mb-4">AI Tools</h4>
              <ul className="space-y-2 text-gray-400">
                <li><button onClick={() => setActiveTab("documents")} className="hover:text-white">Document Generator</button></li>
                <li><button onClick={() => setActiveTab("valuation")} className="hover:text-white">Valuation Calculator</button></li>
                <li><button onClick={() => setActiveTab("compliance")} className="hover:text-white">Compliance Checker</button></li>
                <li><button onClick={() => setActiveTab("insights")} className="hover:text-white">Policy Insights</button></li>
              </ul>
            </div>
            <div>
              <h4 className="mb-4">Legal</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-white">Terms of Service</a></li>
                <li><a href="#" className="hover:text-white">Contact</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2025 Bhoomitra. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
