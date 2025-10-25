import { useState } from "react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Badge } from "./ui/badge";
import { Search, MapPin, FileText, AlertTriangle, CheckCircle } from "lucide-react";

interface LandRecord {
  id: string;
  surveyNumber: string;
  district: string;
  state: string;
  area: string;
  currentOwner: string;
  ownershipTransfers: number;
  legalDisputes: number;
  status: "clear" | "disputed" | "encumbered";
  lastUpdated: string;
}

export function SearchLand() {
  const [searchQuery, setSearchQuery] = useState("");
  const [district, setDistrict] = useState("");
  const [state, setState] = useState("");
  const [searchResults, setSearchResults] = useState<LandRecord[]>([]);
  const [hasSearched, setHasSearched] = useState(false);

  // Mock data for demonstration
  const mockResults: LandRecord[] = [
    {
      id: "1",
      surveyNumber: "123/4A",
      district: "Bangalore Urban",
      state: "Karnataka",
      area: "2.5 acres",
      currentOwner: "Rajesh Kumar",
      ownershipTransfers: 3,
      legalDisputes: 0,
      status: "clear",
      lastUpdated: "2025-10-15",
    },
    {
      id: "2",
      surveyNumber: "456/7B",
      district: "Bangalore Urban",
      state: "Karnataka",
      area: "1.8 acres",
      currentOwner: "Priya Sharma",
      ownershipTransfers: 5,
      legalDisputes: 1,
      status: "disputed",
      lastUpdated: "2025-09-28",
    },
    {
      id: "3",
      surveyNumber: "789/2C",
      district: "Bangalore Rural",
      state: "Karnataka",
      area: "3.2 acres",
      currentOwner: "Venkat Reddy",
      ownershipTransfers: 2,
      legalDisputes: 0,
      status: "encumbered",
      lastUpdated: "2025-10-20",
    },
  ];

  const handleSearch = () => {
    // Simulate search
    const filtered = mockResults.filter((record) => {
      const matchesQuery = searchQuery === "" || 
        record.surveyNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
        record.currentOwner.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesDistrict = district === "" || 
        record.district.toLowerCase().includes(district.toLowerCase());
      const matchesState = state === "" || 
        record.state.toLowerCase().includes(state.toLowerCase());
      
      return matchesQuery && matchesDistrict && matchesState;
    });

    setSearchResults(filtered);
    setHasSearched(true);
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "clear":
        return (
          <Badge className="bg-emerald-100 text-emerald-700 hover:bg-emerald-100">
            <CheckCircle className="w-3 h-3 mr-1" />
            Clear
          </Badge>
        );
      case "disputed":
        return (
          <Badge className="bg-red-100 text-red-700 hover:bg-red-100">
            <AlertTriangle className="w-3 h-3 mr-1" />
            Disputed
          </Badge>
        );
      case "encumbered":
        return (
          <Badge className="bg-yellow-100 text-yellow-700 hover:bg-yellow-100">
            <AlertTriangle className="w-3 h-3 mr-1" />
            Encumbered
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
          <h1 className="mb-2 text-gray-900">Search Land Records</h1>
          <p className="text-gray-600">
            Search our comprehensive database of verified land records and ownership
            history.
          </p>
        </div>

        {/* Search Form */}
        <Card className="p-6 mb-8">
          <div className="grid md:grid-cols-3 gap-4 mb-4">
            <div>
              <Label htmlFor="search">Survey Number / Owner Name</Label>
              <Input
                id="search"
                placeholder="e.g., 123/4A or John Doe"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="district-search">District</Label>
              <Input
                id="district-search"
                placeholder="Enter district"
                value={district}
                onChange={(e) => setDistrict(e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="state-search">State</Label>
              <Input
                id="state-search"
                placeholder="Enter state"
                value={state}
                onChange={(e) => setState(e.target.value)}
              />
            </div>
          </div>
          <Button onClick={handleSearch} className="w-full md:w-auto">
            <Search className="w-4 h-4 mr-2" />
            Search Records
          </Button>
        </Card>

        {/* Search Results */}
        {hasSearched && (
          <div>
            <div className="mb-4">
              <p className="text-gray-600">
                Found {searchResults.length} record(s)
              </p>
            </div>

            {searchResults.length === 0 ? (
              <Card className="p-12 text-center">
                <FileText className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="mb-2 text-gray-900">No Records Found</h3>
                <p className="text-gray-600">
                  Try adjusting your search criteria or upload documents to add new
                  records.
                </p>
              </Card>
            ) : (
              <div className="space-y-4">
                {searchResults.map((record) => (
                  <Card key={record.id} className="p-6 hover:shadow-lg transition-shadow">
                    <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-3">
                          <div>
                            <h3 className="text-gray-900 mb-1">
                              Survey No. {record.surveyNumber}
                            </h3>
                            <div className="flex items-center gap-2 text-gray-600 mb-2">
                              <MapPin className="w-4 h-4" />
                              <span>
                                {record.district}, {record.state}
                              </span>
                            </div>
                          </div>
                          {getStatusBadge(record.status)}
                        </div>

                        <div className="grid md:grid-cols-2 gap-4 mb-4">
                          <div>
                            <p className="text-sm text-gray-600">Current Owner</p>
                            <p className="text-gray-900">{record.currentOwner}</p>
                          </div>
                          <div>
                            <p className="text-sm text-gray-600">Area</p>
                            <p className="text-gray-900">{record.area}</p>
                          </div>
                          <div>
                            <p className="text-sm text-gray-600">Ownership Transfers</p>
                            <p className="text-gray-900">{record.ownershipTransfers}</p>
                          </div>
                          <div>
                            <p className="text-sm text-gray-600">Legal Disputes</p>
                            <p className={record.legalDisputes > 0 ? "text-red-600" : "text-gray-900"}>
                              {record.legalDisputes}
                            </p>
                          </div>
                        </div>

                        <p className="text-sm text-gray-500">
                          Last updated: {new Date(record.lastUpdated).toLocaleDateString()}
                        </p>
                      </div>

                      <Button variant="outline">View Details</Button>
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
