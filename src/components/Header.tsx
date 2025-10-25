import { Button } from "./ui/button";
import { 
  FileText, 
  Search, 
  LayoutDashboard, 
  Menu, 
  Bot, 
  Map, 
  FileEdit, 
  IndianRupee, 
  Shield, 
  BarChart3 
} from "lucide-react";
import { Sheet, SheetContent, SheetTrigger } from "./ui/sheet";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "./ui/dropdown-menu";

interface HeaderProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export function Header({ activeTab, onTabChange }: HeaderProps) {
  const mainNavItems = [
    { id: "home", label: "Home", icon: null },
    { id: "ai-assistant", label: "AI Assistant", icon: Bot },
    { id: "upload", label: "Upload", icon: FileText },
    { id: "search", label: "Search", icon: Search },
  ];

  const toolsNavItems = [
    { id: "geospatial", label: "Map View", icon: Map },
    { id: "documents", label: "Generate Docs", icon: FileEdit },
    { id: "valuation", label: "Valuation", icon: IndianRupee },
    { id: "compliance", label: "Compliance", icon: Shield },
    { id: "insights", label: "Insights", icon: BarChart3 },
  ];

  return (
    <header className="border-b bg-white sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-emerald-600 rounded-lg flex items-center justify-center">
            <FileText className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-emerald-700">Bhoomitra</h1>
            <p className="text-xs text-gray-600">Land History Verification</p>
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-6">
          {mainNavItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onTabChange(item.id)}
              className={`flex items-center gap-2 transition-colors ${
                activeTab === item.id
                  ? "text-emerald-600"
                  : "text-gray-600 hover:text-emerald-600"
              }`}
            >
              {item.icon && <item.icon className="w-4 h-4" />}
              <span>{item.label}</span>
            </button>
          ))}
          
          <DropdownMenu>
            <DropdownMenuTrigger className="flex items-center gap-2 text-gray-600 hover:text-emerald-600 transition-colors">
              <LayoutDashboard className="w-4 h-4" />
              <span>Tools</span>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48">
              {toolsNavItems.map((item) => (
                <DropdownMenuItem
                  key={item.id}
                  onClick={() => onTabChange(item.id)}
                  className="flex items-center gap-2 cursor-pointer"
                >
                  <item.icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </DropdownMenuItem>
              ))}
              <DropdownMenuSeparator />
              <DropdownMenuItem
                onClick={() => onTabChange("dashboard")}
                className="flex items-center gap-2 cursor-pointer"
              >
                <LayoutDashboard className="w-4 h-4" />
                <span>Dashboard</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </nav>

        <div className="hidden lg:block">
          <Button onClick={() => onTabChange("ai-assistant")}>Get Started</Button>
        </div>

        {/* Mobile Navigation */}
        <Sheet>
          <SheetTrigger asChild className="lg:hidden">
            <Button variant="outline" size="icon">
              <Menu className="w-5 h-5" />
            </Button>
          </SheetTrigger>
          <SheetContent>
            <div className="flex flex-col gap-3 mt-8">
              {mainNavItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => onTabChange(item.id)}
                  className={`flex items-center gap-2 p-2 rounded-lg transition-colors ${
                    activeTab === item.id
                      ? "bg-emerald-50 text-emerald-600"
                      : "text-gray-600 hover:bg-gray-50"
                  }`}
                >
                  {item.icon && <item.icon className="w-5 h-5" />}
                  <span>{item.label}</span>
                </button>
              ))}
              <div className="border-t pt-3 mt-2">
                <p className="text-xs text-gray-500 mb-2 px-2">AI Tools</p>
                {toolsNavItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => onTabChange(item.id)}
                    className={`flex items-center gap-2 p-2 rounded-lg transition-colors w-full ${
                      activeTab === item.id
                        ? "bg-emerald-50 text-emerald-600"
                        : "text-gray-600 hover:bg-gray-50"
                    }`}
                  >
                    <item.icon className="w-5 h-5" />
                    <span>{item.label}</span>
                  </button>
                ))}
                <button
                  onClick={() => onTabChange("dashboard")}
                  className={`flex items-center gap-2 p-2 rounded-lg transition-colors w-full ${
                    activeTab === "dashboard"
                      ? "bg-emerald-50 text-emerald-600"
                      : "text-gray-600 hover:bg-gray-50"
                  }`}
                >
                  <LayoutDashboard className="w-5 h-5" />
                  <span>Dashboard</span>
                </button>
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
