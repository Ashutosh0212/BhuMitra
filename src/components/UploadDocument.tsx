import { useState } from "react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Textarea } from "./ui/textarea";
import { Upload, File, CheckCircle, AlertCircle } from "lucide-react";
import { Progress } from "./ui/progress";
import { Alert, AlertDescription } from "./ui/alert";

export function UploadDocument() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadComplete, setUploadComplete] = useState(false);
  const [formData, setFormData] = useState({
    documentType: "",
    surveyNumber: "",
    district: "",
    state: "",
    notes: "",
  });

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0]);
      setUploadComplete(false);
    }
  };

  const handleUpload = () => {
    if (!selectedFile) return;

    setUploading(true);
    setUploadProgress(0);

    // Simulate upload progress
    const interval = setInterval(() => {
      setUploadProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setUploading(false);
          setUploadComplete(true);
          return 100;
        }
        return prev + 10;
      });
    }, 300);
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-3xl mx-auto">
        <div className="mb-8">
          <h1 className="mb-2 text-gray-900">Upload Land Document</h1>
          <p className="text-gray-600">
            Upload government land documents for verification and analysis.
            Supported formats: PDF, JPG, PNG
          </p>
        </div>

        <Card className="p-8">
          {uploadComplete && (
            <Alert className="mb-6 border-emerald-200 bg-emerald-50">
              <CheckCircle className="h-4 w-4 text-emerald-600" />
              <AlertDescription className="text-emerald-700">
                Document uploaded successfully! Analysis is in progress.
              </AlertDescription>
            </Alert>
          )}

          <div className="space-y-6">
            {/* Document Type */}
            <div>
              <Label htmlFor="documentType">Document Type</Label>
              <Select
                value={formData.documentType}
                onValueChange={(value) => handleInputChange("documentType", value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select document type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="sale-deed">Sale Deed</SelectItem>
                  <SelectItem value="title-deed">Title Deed</SelectItem>
                  <SelectItem value="encumbrance">Encumbrance Certificate</SelectItem>
                  <SelectItem value="survey-map">Survey Map</SelectItem>
                  <SelectItem value="mutation">Mutation Certificate</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Survey Number */}
            <div>
              <Label htmlFor="surveyNumber">Survey Number / Plot Number</Label>
              <Input
                id="surveyNumber"
                placeholder="e.g., 123/4A"
                value={formData.surveyNumber}
                onChange={(e) => handleInputChange("surveyNumber", e.target.value)}
              />
            </div>

            {/* Location */}
            <div className="grid md:grid-cols-2 gap-4">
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
            </div>

            {/* File Upload */}
            <div>
              <Label>Upload Document</Label>
              <div className="mt-2">
                <label
                  htmlFor="file-upload"
                  className="border-2 border-dashed border-gray-300 rounded-lg p-8 flex flex-col items-center justify-center cursor-pointer hover:border-emerald-500 transition-colors"
                >
                  {selectedFile ? (
                    <div className="flex items-center gap-3 text-emerald-600">
                      <File className="w-8 h-8" />
                      <div>
                        <p>{selectedFile.name}</p>
                        <p className="text-sm text-gray-500">
                          {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
                        </p>
                      </div>
                    </div>
                  ) : (
                    <>
                      <Upload className="w-12 h-12 text-gray-400 mb-3" />
                      <p className="text-gray-600">Click to upload or drag and drop</p>
                      <p className="text-sm text-gray-500 mt-1">
                        PDF, PNG, JPG up to 10MB
                      </p>
                    </>
                  )}
                  <input
                    id="file-upload"
                    type="file"
                    className="hidden"
                    accept=".pdf,.jpg,.jpeg,.png"
                    onChange={handleFileChange}
                  />
                </label>
              </div>
            </div>

            {/* Upload Progress */}
            {uploading && (
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-sm text-gray-600">Uploading...</span>
                  <span className="text-sm text-gray-600">{uploadProgress}%</span>
                </div>
                <Progress value={uploadProgress} />
              </div>
            )}

            {/* Notes */}
            <div>
              <Label htmlFor="notes">Additional Notes (Optional)</Label>
              <Textarea
                id="notes"
                placeholder="Any additional information about the document..."
                rows={4}
                value={formData.notes}
                onChange={(e) => handleInputChange("notes", e.target.value)}
              />
            </div>

            {/* Submit Button */}
            <div className="flex gap-4 pt-4">
              <Button
                onClick={handleUpload}
                disabled={!selectedFile || uploading}
                className="flex-1"
              >
                {uploading ? "Uploading..." : "Upload & Analyze"}
              </Button>
              <Button
                variant="outline"
                onClick={() => {
                  setSelectedFile(null);
                  setUploadComplete(false);
                  setUploadProgress(0);
                  setFormData({
                    documentType: "",
                    surveyNumber: "",
                    district: "",
                    state: "",
                    notes: "",
                  });
                }}
              >
                Clear
              </Button>
            </div>
          </div>
        </Card>

        {/* Info Card */}
        <Alert className="mt-6">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>
            Your documents are encrypted and securely stored. We use advanced OCR
            and AI technology to extract and verify land information.
          </AlertDescription>
        </Alert>
      </div>
    </div>
  );
}
