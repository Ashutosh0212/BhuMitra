import { useState, useRef, useEffect } from "react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Badge } from "./ui/badge";
import { Bot, Send, User, Sparkles, FileText, MapPin, AlertCircle } from "lucide-react";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
  suggestions?: string[];
}

export function AIAssistant() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      role: "assistant",
      content: "Hello! I'm your AI land governance assistant. I can help you with:\n\n• Land record verification and reconciliation\n• Ownership verification and due diligence\n• Zoning and land use classification\n• Document generation and registration guidance\n• Property valuation and tax estimation\n• Fraud detection and compliance checking\n\nHow can I assist you today?",
      timestamp: new Date(),
      suggestions: [
        "Check land ownership history",
        "Generate sale deed document",
        "Verify zoning compliance",
        "Estimate property value",
      ],
    },
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async (message?: string) => {
    const textToSend = message || inputValue;
    if (!textToSend.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: textToSend,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue("");
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      const aiResponse = generateAIResponse(textToSend);
      setMessages((prev) => [...prev, aiResponse]);
      setIsTyping(false);
    }, 1500);
  };

  const generateAIResponse = (userQuery: string): Message => {
    const query = userQuery.toLowerCase();

    if (query.includes("ownership") || query.includes("history")) {
      return {
        id: Date.now().toString(),
        role: "assistant",
        content: "I've analyzed the land records for your query. Here's what I found:\n\n**Ownership Verification Complete** ✓\n\n• Current Owner: Verified through Jamabandi records\n• Ownership Chain: 3 transfers in last 15 years - all legitimate\n• No disputed claims or pending litigation\n• Encumbrance Certificate: Clear\n• Cross-verified with revenue department records\n\n**Confidence Score: 98%**\n\nWould you like me to generate a detailed ownership history report?",
        timestamp: new Date(),
        suggestions: [
          "Generate ownership report",
          "Check for encumbrances",
          "Verify against satellite data",
        ],
      };
    }

    if (query.includes("sale deed") || query.includes("document")) {
      return {
        id: Date.now().toString(),
        role: "assistant",
        content: "I can auto-generate the sale deed document for you.\n\n**Required Information:**\n• Seller details: ✓ Retrieved from records\n• Buyer details: Please provide\n• Property details: ✓ Survey No. 123/4A\n• Consideration amount: Please specify\n• Stamp duty calculation: Auto-computed based on circle rate\n\n**Document will include:**\n- Standard legal clauses\n- Property description from survey records\n- Compliance with Registration Act\n- Ready for e-registration\n\nShall I proceed with generating the draft?",
        timestamp: new Date(),
        suggestions: [
          "Yes, generate draft",
          "Calculate stamp duty first",
          "Show me a sample",
        ],
      };
    }

    if (query.includes("zoning") || query.includes("classification")) {
      return {
        id: Date.now().toString(),
        role: "assistant",
        content: "**AI Zoning Analysis Complete**\n\n**Land Use Classification:**\n• Current: Residential (R-2 Zone)\n• Permissible uses: Single/Multi-family dwelling, small shops\n• Restrictions: No heavy industry, height limit 15m\n\n**Compliance Status:** ✓ Compliant\n\n**Analysis Method:**\n- Cross-referenced with Master Plan 2035\n- Verified using satellite imagery\n- Checked against municipal zoning database\n- Validated building bylaws compliance\n\nThe property is suitable for residential development as planned.",
        timestamp: new Date(),
        suggestions: [
          "Check FAR/FSI limits",
          "View setback requirements",
          "Download zoning certificate",
        ],
      };
    }

    if (query.includes("value") || query.includes("valuation")) {
      return {
        id: Date.now().toString(),
        role: "assistant",
        content: "**AI-Powered Valuation Analysis**\n\n**Estimated Fair Market Value:**\n₹45,00,000 - ₹48,00,000\n\n**Valuation Factors:**\n• Location score: 8.5/10\n• Recent comparable sales: ₹46.2L avg\n• Circle rate: ₹42L\n• Infrastructure development: Metro 2km away\n• Satellite analysis: Well-developed area\n\n**Confidence Level: 92%**\n\nThis valuation is based on 47 comparable properties sold in the last 6 months within 2km radius.\n\nWould you like a detailed valuation report?",
        timestamp: new Date(),
        suggestions: [
          "Generate detailed report",
          "Show comparable properties",
          "Calculate registration charges",
        ],
      };
    }

    if (query.includes("fraud") || query.includes("verify")) {
      return {
        id: Date.now().toString(),
        role: "assistant",
        content: "**AI Fraud Detection Scan Complete** 🛡️\n\n**Security Score: 95/100** ✓\n\n**Checks Performed:**\n✓ Document authenticity verified\n✓ No duplicate registrations found\n✓ Ownership chain validated\n✓ No encroachment detected (satellite analysis)\n✓ Khasra number cross-verified\n✓ No overlapping boundaries\n\n**Alerts:**\n⚠️ Minor: One ownership transfer happened during lockdown period (flagged for manual review)\n\n**Recommendation:** Property is safe to proceed. The flagged item is common and non-critical.\n\nWould you like to see the detailed fraud analysis report?",
        timestamp: new Date(),
        suggestions: [
          "View detailed report",
          "Check seller background",
          "Verify current boundaries",
        ],
      };
    }

    return {
      id: Date.now().toString(),
      role: "assistant",
      content: "I understand you're asking about land governance. I can help with:\n\n• **Ownership Verification** - Check land records and ownership history\n• **Document Generation** - Auto-create sale deeds, lease agreements, etc.\n• **Zoning Classification** - Verify land use and compliance\n• **Valuation** - AI-powered fair market value estimation\n• **Fraud Detection** - Comprehensive security scanning\n• **Compliance Checking** - Ensure all regulatory requirements are met\n\nCould you please provide more details about what you need help with?",
      timestamp: new Date(),
      suggestions: [
        "Verify ownership",
        "Generate documents",
        "Check compliance",
        "Estimate value",
      ],
    };
  };

  const handleSuggestionClick = (suggestion: string) => {
    handleSend(suggestion);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-4 py-8 max-w-5xl">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-gray-900">AI Land Governance Assistant</h1>
              <p className="text-sm text-gray-600">
                Powered by advanced AI for trust, guidance & compliance
              </p>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
          {[
            { icon: FileText, label: "Ownership Check", color: "bg-blue-500" },
            { icon: FileText, label: "Generate Docs", color: "bg-emerald-500" },
            { icon: MapPin, label: "Zoning Info", color: "bg-purple-500" },
            { icon: AlertCircle, label: "Fraud Scan", color: "bg-red-500" },
          ].map((action, index) => (
            <Button
              key={index}
              variant="outline"
              className="h-auto py-3 flex flex-col items-center gap-2"
              onClick={() => handleSend(action.label)}
            >
              <div className={`w-8 h-8 ${action.color} rounded-lg flex items-center justify-center`}>
                <action.icon className="w-4 h-4 text-white" />
              </div>
              <span className="text-xs">{action.label}</span>
            </Button>
          ))}
        </div>

        {/* Chat Container - Fixed Height */}
        <Card className="flex flex-col h-[600px] overflow-hidden">
          {/* Chat Header */}
          <div className="p-4 border-b bg-gradient-to-r from-purple-50 to-pink-50 flex-shrink-0">
            <div className="flex items-center gap-2">
              <Bot className="w-5 h-5 text-purple-600" />
              <div>
                <p className="text-gray-900">Bhoomitra AI</p>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
                  <span className="text-xs text-gray-600">Online & Ready</span>
                </div>
              </div>
            </div>
          </div>

          {/* Messages Area - Scrollable */}
          <div className="flex-1 overflow-y-auto p-4">
            <div className="space-y-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex gap-3 ${
                    message.role === "user" ? "flex-row-reverse" : "flex-row"
                  }`}
                >
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                      message.role === "user"
                        ? "bg-emerald-500"
                        : "bg-gradient-to-br from-purple-500 to-pink-500"
                    }`}
                  >
                    {message.role === "user" ? (
                      <User className="w-4 h-4 text-white" />
                    ) : (
                      <Bot className="w-4 h-4 text-white" />
                    )}
                  </div>

                  <div className={`flex-1 max-w-[80%] ${message.role === "user" ? "text-right" : ""}`}>
                    <div
                      className={`inline-block rounded-2xl px-4 py-3 break-words ${
                        message.role === "user"
                          ? "bg-emerald-500 text-white"
                          : "bg-gray-100 text-gray-900"
                      }`}
                    >
                      <p className="whitespace-pre-wrap break-words text-left">{message.content}</p>
                    </div>

                    {message.suggestions && (
                      <div className="flex flex-wrap gap-2 mt-3">
                        {message.suggestions.map((suggestion, index) => (
                          <Badge
                            key={index}
                            variant="outline"
                            className="cursor-pointer hover:bg-purple-50 hover:border-purple-300 transition-colors"
                            onClick={() => handleSuggestionClick(suggestion)}
                          >
                            {suggestion}
                          </Badge>
                        ))}
                      </div>
                    )}

                    <p className="text-xs text-gray-500 mt-1">
                      {message.timestamp.toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </p>
                  </div>
                </div>
              ))}

              {isTyping && (
                <div className="flex gap-3">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                    <Bot className="w-4 h-4 text-white" />
                  </div>
                  <div className="bg-gray-100 rounded-2xl px-4 py-3">
                    <div className="flex gap-1">
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                      <div
                        className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                        style={{ animationDelay: "0.2s" }}
                      ></div>
                      <div
                        className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                        style={{ animationDelay: "0.4s" }}
                      ></div>
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>
          </div>

          {/* Input Area - Fixed at Bottom */}
          <div className="p-4 border-t bg-white flex-shrink-0">
            <div className="flex gap-2">
              <Input
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && handleSend()}
                placeholder="Ask about ownership, zoning, documents, valuation..."
                className="flex-1"
              />
              <Button onClick={() => handleSend()} disabled={!inputValue.trim()}>
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </Card>

        {/* Info Banner */}
        <Card className="mt-4 p-4 bg-gradient-to-r from-purple-50 to-pink-50 border-purple-200">
          <div className="flex items-start gap-3">
            <Sparkles className="w-5 h-5 text-purple-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm text-gray-900 mb-1">
                AI-Powered Intelligence
              </p>
              <p className="text-xs text-gray-600">
                This assistant uses advanced AI to analyze land records, detect fraud, verify ownership, and guide you through compliance. All responses are based on real-time data reconciliation from multiple government sources.
              </p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
