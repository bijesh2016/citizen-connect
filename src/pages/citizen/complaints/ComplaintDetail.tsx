import { useParams, Link } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { ArrowLeft, MapPin, Calendar, Tag, AlertTriangle, Image } from "lucide-react";
import { StatusTimeline, type ComplaintStatus } from "@/components/StatusTimeline";
import { cn } from "@/lib/utils";

interface ComplaintData {
  id: string;
  subject: string;
  description: string;
  category: string;
  status: ComplaintStatus;
  priority: "low" | "medium" | "high" | "urgent";
  submittedDate: string;
  ward: string;
  address: string;
  photos: string[];
  stages: {
    status: ComplaintStatus;
    label: string;
    date?: string;
    note?: string;
    officer?: string;
  }[];
}

const mockComplaint: Record<string, ComplaintData> = {
  "CMP-2024-00156": {
    id: "CMP-2024-00156",
    subject: "Street light not working near Main Road",
    description: "The street light near the intersection of Main Road and Park Avenue has not been working for the past week. This is causing safety concerns for pedestrians and drivers during night time. The pole number is SL-456 and it's located near the bus stop.",
    category: "Street Lights",
    status: "in_progress",
    priority: "medium",
    submittedDate: "December 10, 2024 at 3:45 PM",
    ward: "Ward 1 - Central Area",
    address: "Main Road & Park Avenue intersection, near Central Bus Stop",
    photos: [],
    stages: [
      {
        status: "submitted",
        label: "Submitted",
        date: "December 10, 2024 at 3:45 PM",
        note: "Complaint registered successfully",
      },
      {
        status: "assigned",
        label: "Assigned",
        date: "December 10, 2024 at 5:30 PM",
        officer: "Mr. Ramesh Kumar",
        note: "Assigned to Electrical Maintenance Team",
      },
      {
        status: "in_progress",
        label: "In Progress",
        date: "December 11, 2024 at 10:00 AM",
        note: "Team dispatched to inspect the faulty street light. Parts ordered for replacement.",
      },
      {
        status: "resolved",
        label: "Resolved",
      },
    ],
  },
  "CMP-2024-00142": {
    id: "CMP-2024-00142",
    subject: "Water pipeline leakage",
    description: "Major water leakage from the main pipeline on 5th Street. Water has been continuously flowing for 2 days causing wastage and road damage.",
    category: "Water Supply",
    status: "assigned",
    priority: "high",
    submittedDate: "December 8, 2024 at 11:20 AM",
    ward: "Ward 3 - South Zone",
    address: "5th Street, opposite Government School",
    photos: [],
    stages: [
      {
        status: "submitted",
        label: "Submitted",
        date: "December 8, 2024 at 11:20 AM",
        note: "Complaint registered successfully",
      },
      {
        status: "assigned",
        label: "Assigned",
        date: "December 8, 2024 at 2:00 PM",
        officer: "Mr. Suresh Patel",
        note: "Assigned to Water Supply Department for urgent action",
      },
      {
        status: "in_progress",
        label: "In Progress",
      },
      {
        status: "resolved",
        label: "Resolved",
      },
    ],
  },
};

const priorityConfig: Record<string, { label: string; className: string }> = {
  low: { label: "Low Priority", className: "bg-muted text-muted-foreground" },
  medium: { label: "Medium Priority", className: "bg-primary/10 text-primary border-primary/20" },
  high: { label: "High Priority", className: "bg-warning/10 text-warning border-warning/20" },
  urgent: { label: "Urgent", className: "bg-destructive/10 text-destructive border-destructive/20" },
};

export default function ComplaintDetail() {
  const { id } = useParams<{ id: string }>();
  const complaint = mockComplaint[id || ""] || mockComplaint["CMP-2024-00156"];
  const priority = priorityConfig[complaint.priority];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/30 to-background">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Header */}
        <div className="mb-8">
          <Link
            to="/citizen/complaints"
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-4"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Complaints
          </Link>
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-sm font-mono text-muted-foreground">{complaint.id}</span>
                <Badge variant="outline" className={cn(priority.className)}>
                  {priority.label}
                </Badge>
              </div>
              <h1 className="text-2xl font-bold text-foreground">{complaint.subject}</h1>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Complaint Details */}
            <Card className="card-shadow">
              <CardHeader>
                <CardTitle className="text-lg">Complaint Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h4 className="text-sm font-medium text-muted-foreground mb-2">Description</h4>
                  <p className="text-foreground">{complaint.description}</p>
                </div>
                
                <Separator />
                
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="flex items-start gap-3">
                    <Tag className="h-5 w-5 text-muted-foreground mt-0.5" />
                    <div>
                      <p className="text-sm text-muted-foreground">Category</p>
                      <p className="font-medium">{complaint.category}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Calendar className="h-5 w-5 text-muted-foreground mt-0.5" />
                    <div>
                      <p className="text-sm text-muted-foreground">Submitted On</p>
                      <p className="font-medium">{complaint.submittedDate}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPin className="h-5 w-5 text-muted-foreground mt-0.5" />
                    <div>
                      <p className="text-sm text-muted-foreground">Ward</p>
                      <p className="font-medium">{complaint.ward}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <AlertTriangle className="h-5 w-5 text-muted-foreground mt-0.5" />
                    <div>
                      <p className="text-sm text-muted-foreground">Priority</p>
                      <p className="font-medium capitalize">{complaint.priority}</p>
                    </div>
                  </div>
                </div>

                <Separator />

                <div className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-muted-foreground mt-0.5" />
                  <div>
                    <p className="text-sm text-muted-foreground">Location Address</p>
                    <p className="font-medium">{complaint.address}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Photos */}
            <Card className="card-shadow">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Image className="h-5 w-5" />
                  Attached Photos
                </CardTitle>
              </CardHeader>
              <CardContent>
                {complaint.photos.length > 0 ? (
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {complaint.photos.map((photo, index) => (
                      <div key={index} className="aspect-square bg-muted rounded-lg" />
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8 text-muted-foreground">
                    <Image className="h-12 w-12 mx-auto mb-3 opacity-50" />
                    <p>No photos attached</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Timeline Sidebar */}
          <div className="lg:col-span-1">
            <Card className="card-shadow sticky top-8">
              <CardHeader>
                <CardTitle className="text-lg">Status Timeline</CardTitle>
                <CardDescription>Track the progress of your complaint</CardDescription>
              </CardHeader>
              <CardContent>
                <StatusTimeline currentStatus={complaint.status} stages={complaint.stages} />
              </CardContent>
            </Card>

            {/* Actions */}
            <Card className="card-shadow mt-6">
              <CardHeader>
                <CardTitle className="text-lg">Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button variant="outline" className="w-full">
                  Add Comment
                </Button>
                <Button variant="outline" className="w-full">
                  Upload More Photos
                </Button>
                {complaint.status !== "resolved" && (
                  <Button variant="destructive" className="w-full">
                    Escalate Complaint
                  </Button>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
