import { Card } from "./ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";
import { FileText, Clock, CheckCircle, AlertTriangle, Download, Eye } from "lucide-react";

interface Document {
  id: string;
  fileName: string;
  documentType: string;
  surveyNumber: string;
  uploadDate: string;
  status: "processing" | "completed" | "error";
  size: string;
}

interface SavedSearch {
  id: string;
  surveyNumber: string;
  location: string;
  savedDate: string;
  status: "clear" | "disputed" | "encumbered";
}

export function Dashboard() {
  const uploadedDocuments: Document[] = [
    {
      id: "1",
      fileName: "sale_deed_123.pdf",
      documentType: "Sale Deed",
      surveyNumber: "123/4A",
      uploadDate: "2025-10-23",
      status: "completed",
      size: "2.4 MB",
    },
    {
      id: "2",
      fileName: "title_deed_456.pdf",
      documentType: "Title Deed",
      surveyNumber: "456/7B",
      uploadDate: "2025-10-24",
      status: "processing",
      size: "1.8 MB",
    },
    {
      id: "3",
      fileName: "encumbrance_789.pdf",
      documentType: "Encumbrance Certificate",
      surveyNumber: "789/2C",
      uploadDate: "2025-10-25",
      status: "completed",
      size: "3.1 MB",
    },
  ];

  const savedSearches: SavedSearch[] = [
    {
      id: "1",
      surveyNumber: "123/4A",
      location: "Bangalore Urban, Karnataka",
      savedDate: "2025-10-23",
      status: "clear",
    },
    {
      id: "2",
      surveyNumber: "456/7B",
      location: "Bangalore Urban, Karnataka",
      savedDate: "2025-10-24",
      status: "disputed",
    },
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "completed":
        return (
          <Badge className="bg-emerald-100 text-emerald-700 hover:bg-emerald-100">
            <CheckCircle className="w-3 h-3 mr-1" />
            Completed
          </Badge>
        );
      case "processing":
        return (
          <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-100">
            <Clock className="w-3 h-3 mr-1" />
            Processing
          </Badge>
        );
      case "error":
        return (
          <Badge className="bg-red-100 text-red-700 hover:bg-red-100">
            <AlertTriangle className="w-3 h-3 mr-1" />
            Error
          </Badge>
        );
      case "clear":
        return (
          <Badge className="bg-emerald-100 text-emerald-700 hover:bg-emerald-100">
            Clear
          </Badge>
        );
      case "disputed":
        return (
          <Badge className="bg-red-100 text-red-700 hover:bg-red-100">
            Disputed
          </Badge>
        );
      case "encumbered":
        return (
          <Badge className="bg-yellow-100 text-yellow-700 hover:bg-yellow-100">
            Encumbered
          </Badge>
        );
      default:
        return null;
    }
  };

  const stats = [
    {
      label: "Documents Uploaded",
      value: uploadedDocuments.length,
      icon: FileText,
      color: "bg-blue-500",
    },
    {
      label: "Completed Analysis",
      value: uploadedDocuments.filter((d) => d.status === "completed").length,
      icon: CheckCircle,
      color: "bg-emerald-500",
    },
    {
      label: "Saved Searches",
      value: savedSearches.length,
      icon: Eye,
      color: "bg-purple-500",
    },
    {
      label: "Pending Reviews",
      value: uploadedDocuments.filter((d) => d.status === "processing").length,
      icon: Clock,
      color: "bg-yellow-500",
    },
  ];

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="mb-2 text-gray-900">Dashboard</h1>
          <p className="text-gray-600">
            Manage your uploaded documents and saved land searches.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid md:grid-cols-4 gap-4 mb-8">
          {stats.map((stat, index) => (
            <Card key={index} className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">{stat.label}</p>
                  <p className="text-3xl text-gray-900">{stat.value}</p>
                </div>
                <div className={`w-12 h-12 ${stat.color} rounded-lg flex items-center justify-center`}>
                  <stat.icon className="w-6 h-6 text-white" />
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Tabs */}
        <Tabs defaultValue="documents" className="w-full">
          <TabsList className="grid w-full md:w-auto grid-cols-2 mb-6">
            <TabsTrigger value="documents">My Documents</TabsTrigger>
            <TabsTrigger value="searches">Saved Searches</TabsTrigger>
          </TabsList>

          {/* Documents Tab */}
          <TabsContent value="documents">
            <Card>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>File Name</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Survey No.</TableHead>
                    <TableHead>Upload Date</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {uploadedDocuments.map((doc) => (
                    <TableRow key={doc.id}>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <FileText className="w-4 h-4 text-gray-500" />
                          <div>
                            <p>{doc.fileName}</p>
                            <p className="text-sm text-gray-500">{doc.size}</p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>{doc.documentType}</TableCell>
                      <TableCell>{doc.surveyNumber}</TableCell>
                      <TableCell>
                        {new Date(doc.uploadDate).toLocaleDateString()}
                      </TableCell>
                      <TableCell>{getStatusBadge(doc.status)}</TableCell>
                      <TableCell>
                        <div className="flex gap-2">
                          <Button variant="ghost" size="sm">
                            <Eye className="w-4 h-4" />
                          </Button>
                          <Button variant="ghost" size="sm">
                            <Download className="w-4 h-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Card>
          </TabsContent>

          {/* Saved Searches Tab */}
          <TabsContent value="searches">
            <Card>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Survey Number</TableHead>
                    <TableHead>Location</TableHead>
                    <TableHead>Saved Date</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {savedSearches.map((search) => (
                    <TableRow key={search.id}>
                      <TableCell>{search.surveyNumber}</TableCell>
                      <TableCell>{search.location}</TableCell>
                      <TableCell>
                        {new Date(search.savedDate).toLocaleDateString()}
                      </TableCell>
                      <TableCell>{getStatusBadge(search.status)}</TableCell>
                      <TableCell>
                        <Button variant="outline" size="sm">
                          View Details
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
