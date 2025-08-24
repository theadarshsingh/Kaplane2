import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Upload, Download, CheckCircle, AlertCircle, FileText } from "lucide-react";
import { useState } from "react";

export default function ImportData() {
  const [uploadStatus, setUploadStatus] = useState<'idle' | 'uploading' | 'validating' | 'complete'>('idle');
  const [uploadProgress, setUploadProgress] = useState(0);

  const importCards = [
    {
      title: "Roster Data",
      description: "Upload representative details, roles, markets, and assignments",
      template: "roster-template.csv",
      status: "complete",
      lastUpdate: "2 hours ago"
    },
    {
      title: "Targets",
      description: "Monthly targets by rep or fallback rules by role/market/segment",
      template: "targets-template.csv", 
      status: "pending",
      lastUpdate: "Never"
    },
    {
      title: "Seasonality Factors",
      description: "Monthly adjustment factors by market",
      template: "seasonality-template.csv",
      status: "complete",
      lastUpdate: "1 week ago"
    },
    {
      title: "Ramp Profiles",
      description: "Ramp percentages by role and seniority level",
      template: "ramp-template.csv",
      status: "complete", 
      lastUpdate: "3 days ago"
    }
  ];

  const getStatusIcon = (status: string) => {
    return status === 'complete' 
      ? <CheckCircle className="h-4 w-4 text-success" />
      : <AlertCircle className="h-4 w-4 text-warning" />;
  };

  const getStatusBadge = (status: string) => {
    return status === 'complete'
      ? <Badge variant="outline" className="bg-success/10 text-success border-success/20">Complete</Badge>
      : <Badge variant="outline" className="bg-warning/10 text-warning border-warning/20">Pending</Badge>;
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Import Data</h1>
        <p className="text-muted-foreground">
          Upload and validate your sales capacity data
        </p>
      </div>

      {/* Import Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {importCards.map((card, index) => (
          <Card key={index} className="shadow-sm hover:shadow-md transition-shadow">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg font-semibold flex items-center gap-2">
                  <FileText className="h-5 w-5 text-primary" />
                  {card.title}
                </CardTitle>
                {getStatusIcon(card.status)}
              </div>
              <p className="text-sm text-muted-foreground">{card.description}</p>
            </CardHeader>
            
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Last updated</span>
                <span className="font-medium">{card.lastUpdate}</span>
              </div>
              
              {getStatusBadge(card.status)}
              
              <div className="flex gap-2">
                <Button variant="outline" size="sm" className="flex-1">
                  <Download className="h-4 w-4 mr-2" />
                  Template
                </Button>
                <Button size="sm" className="flex-1">
                  <Upload className="h-4 w-4 mr-2" />
                  Upload
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Upload Flow Demo */}
      <Card className="shadow-sm">
        <CardHeader className="border-b">
          <CardTitle className="text-lg font-semibold">Upload Flow Example</CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <div className="flex-1">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium">roster-data.csv</span>
                  <span className="text-sm text-muted-foreground">
                    {uploadStatus === 'idle' && '2.3 MB'}
                    {uploadStatus === 'uploading' && `${uploadProgress}%`}
                    {uploadStatus === 'validating' && 'Validating...'}
                    {uploadStatus === 'complete' && '✓ Complete'}
                  </span>
                </div>
                <Progress value={uploadStatus === 'complete' ? 100 : uploadProgress} className="h-2" />
              </div>
              <Button 
                variant={uploadStatus === 'complete' ? 'outline' : 'default'}
                size="sm"
                onClick={() => {
                  if (uploadStatus === 'idle') {
                    setUploadStatus('uploading');
                    const interval = setInterval(() => {
                      setUploadProgress(prev => {
                        if (prev >= 90) {
                          clearInterval(interval);
                          setUploadStatus('validating');
                          setTimeout(() => setUploadStatus('complete'), 1500);
                          return 100;
                        }
                        return prev + 10;
                      });
                    }, 200);
                  } else if (uploadStatus === 'complete') {
                    setUploadStatus('idle');
                    setUploadProgress(0);
                  }
                }}
              >
                {uploadStatus === 'idle' && 'Start Upload'}
                {uploadStatus === 'uploading' && 'Uploading...'}
                {uploadStatus === 'validating' && 'Validating...'}
                {uploadStatus === 'complete' && 'Reset Demo'}
              </Button>
            </div>

            {uploadStatus === 'complete' && (
              <div className="p-4 border rounded-lg bg-success/5 border-success/20">
                <div className="flex items-center gap-2 mb-2">
                  <CheckCircle className="h-4 w-4 text-success" />
                  <span className="font-medium text-success">Validation Complete</span>
                </div>
                <p className="text-sm text-muted-foreground mb-3">
                  247 rows processed successfully. Ready to upsert.
                </p>
                <div className="flex gap-2">
                  <Button size="sm" variant="outline">Review Changes</Button>
                  <Button size="sm">Apply Updates</Button>
                </div>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Tips Section */}
      <Card className="shadow-sm">
        <CardHeader>
          <CardTitle className="text-lg font-semibold">Import Tips</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="text-sm space-y-2">
            <p>• <strong>CSV Format:</strong> Use UTF-8 encoding with comma separators</p>
            <p>• <strong>Date Format:</strong> Use YYYY-MM-DD format for all dates</p>
            <p>• <strong>Validation:</strong> Unknown roleIds or markets will be flagged for review</p>
            <p>• <strong>Duplicates:</strong> Existing records will be updated based on matching IDs</p>
            <p>• <strong>Backup:</strong> Data is automatically backed up before each import</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}