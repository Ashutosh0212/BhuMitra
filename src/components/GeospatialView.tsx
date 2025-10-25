import { useState } from "react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Badge } from "./ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import {
  Map,
  Layers,
  Search,
  ZoomIn,
  ZoomOut,
  Maximize,
  AlertTriangle,
  CheckCircle,
  MapPin,
  Satellite,
} from "lucide-react";

interface LandParcel {
  id: string;
  surveyNumber: string;
  area: string;
  owner: string;
  status: "verified" | "disputed" | "encroached";
  boundaries: string;
  zoning: string;
}

export function GeospatialView() {
  const [selectedParcel, setSelectedParcel] = useState<LandParcel | null>(null);
  const [activeLayer, setActiveLayer] = useState<string>("satellite");
  const [searchQuery, setSearchQuery] = useState("");

  const landParcels: LandParcel[] = [
    {
      id: "1",
      surveyNumber: "123/4A",
      area: "2.5 acres",
      owner: "Rajesh Kumar",
      status: "verified",
      boundaries: "Well-defined, GPS verified",
      zoning: "Residential R-2",
    },
    {
      id: "2",
      surveyNumber: "456/7B",
      area: "1.8 acres",
      owner: "Priya Sharma",
      status: "disputed",
      boundaries: "Boundary dispute on east side",
      zoning: "Mixed Use",
    },
    {
      id: "3",
      surveyNumber: "789/2C",
      area: "3.2 acres",
      owner: "Venkat Reddy",
      status: "encroached",
      boundaries: "Minor encroachment detected",
      zoning: "Agricultural",
    },
  ];

  const layers = [
    { id: "satellite", name: "Satellite View", icon: Satellite },
    { id: "cadastral", name: "Cadastral Map", icon: Map },
    { id: "zoning", name: "Zoning Overlay", icon: Layers },
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "verified":
        return (
          <Badge className="bg-emerald-100 text-emerald-700">
            <CheckCircle className="w-3 h-3 mr-1" />
            Verified
          </Badge>
        );
      case "disputed":
        return (
          <Badge className="bg-red-100 text-red-700">
            <AlertTriangle className="w-3 h-3 mr-1" />
            Disputed
          </Badge>
        );
      case "encroached":
        return (
          <Badge className="bg-yellow-100 text-yellow-700">
            <AlertTriangle className="w-3 h-3 mr-1" />
            Encroached
          </Badge>
        );
      default:
        return null;
    }
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-7xl mx-auto">
        <div className="mb-6">
          <h1 className="mb-2 text-gray-900">Geospatial Verification</h1>
          <p className="text-gray-600">
            AI-powered satellite and cadastral analysis for land verification and
            encroachment detection
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Map View */}
          <div className="lg:col-span-2">
            <Card className="overflow-hidden">
              {/* Map Controls */}
              <div className="p-4 bg-gray-50 border-b flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <Input
                      placeholder="Search by survey number..."
                      className="pl-9 w-80"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                    />
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm">
                    <ZoomIn className="w-4 h-4" />
                  </Button>
                  <Button variant="outline" size="sm">
                    <ZoomOut className="w-4 h-4" />
                  </Button>
                  <Button variant="outline" size="sm">
                    <Maximize className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              {/* Layer Tabs */}
              <Tabs value={activeLayer} onValueChange={setActiveLayer} className="w-full">
                <div className="border-b px-4">
                  <TabsList>
                    {layers.map((layer) => (
                      <TabsTrigger key={layer.id} value={layer.id} className="gap-2">
                        <layer.icon className="w-4 h-4" />
                        {layer.name}
                      </TabsTrigger>
                    ))}
                  </TabsList>
                </div>

                <TabsContent value="satellite" className="m-0">
                  <div className="relative h-[500px]">
                    <ImageWithFallback
                      src="https://images.unsplash.com/photo-1736258329532-be8e1684f2e2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzYXRlbGxpdGUlMjBtYXAlMjB0ZXJyYWlufGVufDF8fHx8MTc2MTM3MDQ3OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                      alt="Satellite view"
                      className="w-full h-full object-cover"
                    />
                    {/* Overlay markers */}
                    <div className="absolute top-1/4 left-1/3 group cursor-pointer">
                      <div className="w-8 h-8 bg-emerald-500 rounded-full border-4 border-white shadow-lg animate-pulse hover:scale-110 transition-transform"></div>
                      <div className="absolute top-10 left-1/2 -translate-x-1/2 bg-white px-3 py-2 rounded-lg shadow-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10">
                        <p className="text-sm">Survey No: 123/4A</p>
                        <p className="text-xs text-gray-600">Status: Verified</p>
                      </div>
                    </div>
                    <div className="absolute top-1/2 left-1/2 group cursor-pointer">
                      <div className="w-8 h-8 bg-red-500 rounded-full border-4 border-white shadow-lg animate-pulse hover:scale-110 transition-transform"></div>
                      <div className="absolute top-10 left-1/2 -translate-x-1/2 bg-white px-3 py-2 rounded-lg shadow-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10">
                        <p className="text-sm">Survey No: 456/7B</p>
                        <p className="text-xs text-gray-600">Status: Disputed</p>
                      </div>
                    </div>
                    <div className="absolute bottom-1/4 right-1/3 group cursor-pointer">
                      <div className="w-8 h-8 bg-yellow-500 rounded-full border-4 border-white shadow-lg animate-pulse hover:scale-110 transition-transform"></div>
                      <div className="absolute top-10 left-1/2 -translate-x-1/2 bg-white px-3 py-2 rounded-lg shadow-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10">
                        <p className="text-sm">Survey No: 789/2C</p>
                        <p className="text-xs text-gray-600">Status: Encroached</p>
                      </div>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="cadastral" className="m-0">
                  <div className="h-[500px] bg-gray-100 flex items-center justify-center relative">
                    <div className="absolute inset-0 grid grid-cols-4 grid-rows-4 gap-2 p-4">
                      {Array.from({ length: 16 }).map((_, index) => (
                        <div
                          key={index}
                          className={`border-2 ${
                            index === 5
                              ? "border-emerald-500 bg-emerald-50"
                              : index === 9
                              ? "border-red-500 bg-red-50"
                              : index === 10
                              ? "border-yellow-500 bg-yellow-50"
                              : "border-gray-300 bg-white"
                          } rounded-lg flex items-center justify-center text-xs text-gray-600 hover:shadow-md transition-shadow cursor-pointer`}
                        >
                          {index === 5 && "123/4A"}
                          {index === 9 && "456/7B"}
                          {index === 10 && "789/2C"}
                        </div>
                      ))}
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="zoning" className="m-0">
                  <div className="h-[500px] bg-gray-100 flex items-center justify-center relative">
                    <div className="absolute inset-0 p-4 flex flex-col gap-2">
                      <div className="flex-1 bg-blue-100 border-2 border-blue-500 rounded-lg flex items-center justify-center">
                        <span className="text-blue-700">Residential Zone (R-2)</span>
                      </div>
                      <div className="flex-1 bg-purple-100 border-2 border-purple-500 rounded-lg flex items-center justify-center">
                        <span className="text-purple-700">Mixed Use Zone</span>
                      </div>
                      <div className="flex-1 bg-green-100 border-2 border-green-500 rounded-lg flex items-center justify-center">
                        <span className="text-green-700">Agricultural Zone</span>
                      </div>
                    </div>
                  </div>
                </TabsContent>
              </Tabs>

              {/* Legend */}
              <div className="p-4 bg-gray-50 border-t">
                <div className="flex items-center gap-6 text-sm">
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 bg-emerald-500 rounded-full"></div>
                    <span className="text-gray-700">Verified</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 bg-red-500 rounded-full"></div>
                    <span className="text-gray-700">Disputed</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 bg-yellow-500 rounded-full"></div>
                    <span className="text-gray-700">Encroached</span>
                  </div>
                </div>
              </div>
            </Card>
          </div>

          {/* Parcel List & Details */}
          <div className="space-y-4">
            <Card className="p-4">
              <h3 className="mb-4 text-gray-900">Land Parcels</h3>
              <div className="space-y-3">
                {landParcels.map((parcel) => (
                  <div
                    key={parcel.id}
                    className="p-3 border rounded-lg hover:shadow-md transition-shadow cursor-pointer"
                    onClick={() => setSelectedParcel(parcel)}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <p className="text-gray-900">Survey No. {parcel.surveyNumber}</p>
                        <p className="text-sm text-gray-600">{parcel.area}</p>
                      </div>
                      {getStatusBadge(parcel.status)}
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <MapPin className="w-3 h-3" />
                      <span>{parcel.zoning}</span>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {selectedParcel && (
              <Card className="p-4">
                <h3 className="mb-4 text-gray-900">Parcel Details</h3>
                <div className="space-y-3">
                  <div>
                    <p className="text-sm text-gray-600">Survey Number</p>
                    <p className="text-gray-900">{selectedParcel.surveyNumber}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Area</p>
                    <p className="text-gray-900">{selectedParcel.area}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Current Owner</p>
                    <p className="text-gray-900">{selectedParcel.owner}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Zoning</p>
                    <p className="text-gray-900">{selectedParcel.zoning}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Boundary Status</p>
                    <p className="text-gray-900">{selectedParcel.boundaries}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Verification Status</p>
                    {getStatusBadge(selectedParcel.status)}
                  </div>
                </div>
                <Button className="w-full mt-4">
                  Run AI Verification
                </Button>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
