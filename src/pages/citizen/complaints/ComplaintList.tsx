import { Link } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Plus, ChevronRight, AlertTriangle, Clock, CheckCircle2, Wrench } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ComplaintStatus } from "@/components/StatusTimeline";

interface Complaint {
  id: string;
  subject: string;
  category: string;
  status: ComplaintStatus;
  priority: "low" | "medium" | "high" | "urgent";
  date: string;
  ward: string;
}

const mockComplaints: Complaint[] = [
  {
    id: "CMP-2024-00156",
    subject: "Street light not working near Main Road",
    category: "Street Lights",
    status: "in_progress",
    priority: "medium",
    date: "Dec 10, 2024",
    ward: "Ward 1 - Central Area",
  },
  {
    id: "CMP-2024-00142",
    subject: "Water pipeline leakage",
    category: "Water Supply",
    status: "assigned",
    priority: "high",
    date: "Dec 8, 2024",
    ward: "Ward 3 - South Zone",
  },
  {
    id: "CMP-2024-00128",
    subject: "Garbage not collected for 3 days",
    category: "Waste Management",
    status: "resolved",
    priority: "medium",
    date: "Dec 5, 2024",
    ward: "Ward 2 - North Zone",
  },
  {
    id: "CMP-2024-00115",
    subject: "Road pothole causing accidents",
    category: "Road",
    status: "submitted",
    priority: "urgent",
    date: "Dec 12, 2024",
    ward: "Ward 4 - East Zone",
  },
];

const statusConfig: Record<ComplaintStatus, { label: string; icon: React.ElementType; className: string }> = {
  submitted: { label: "Submitted", icon: Clock, className: "bg-status-pending/10 text-status-pending border-status-pending/20" },
  assigned: { label: "Assigned", icon: AlertTriangle, className: "bg-primary/10 text-primary border-primary/20" },
  in_progress: { label: "In Progress", icon: Wrench, className: "bg-status-processing/10 text-status-processing border-status-processing/20" },
  resolved: { label: "Resolved", icon: CheckCircle2, className: "bg-status-approved/10 text-status-approved border-status-approved/20" },
};

const priorityConfig: Record<string, { label: string; className: string }> = {
  low: { label: "Low", className: "bg-muted text-muted-foreground" },
  medium: { label: "Medium", className: "bg-primary/10 text-primary" },
  high: { label: "High", className: "bg-warning/10 text-warning" },
  urgent: { label: "Urgent", className: "bg-destructive/10 text-destructive" },
};

export default function ComplaintList() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/30 to-background">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Header */}
        <div className="mb-8">
          <Link
            to="/citizen/dashboard"
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-4"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Dashboard
          </Link>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold text-foreground">My Complaints</h1>
              <p className="text-muted-foreground">Track and manage your submitted complaints</p>
            </div>
            <Button asChild className="gap-2">
              <Link to="/citizen/complaints/submit">
                <Plus className="h-4 w-4" />
                New Complaint
              </Link>
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <Card className="card-shadow">
            <CardContent className="p-4 text-center">
              <p className="text-2xl font-bold text-foreground">{mockComplaints.length}</p>
              <p className="text-sm text-muted-foreground">Total</p>
            </CardContent>
          </Card>
          <Card className="card-shadow">
            <CardContent className="p-4 text-center">
              <p className="text-2xl font-bold text-status-pending">
                {mockComplaints.filter((c) => c.status === "submitted").length}
              </p>
              <p className="text-sm text-muted-foreground">Pending</p>
            </CardContent>
          </Card>
          <Card className="card-shadow">
            <CardContent className="p-4 text-center">
              <p className="text-2xl font-bold text-status-processing">
                {mockComplaints.filter((c) => c.status === "in_progress" || c.status === "assigned").length}
              </p>
              <p className="text-sm text-muted-foreground">In Progress</p>
            </CardContent>
          </Card>
          <Card className="card-shadow">
            <CardContent className="p-4 text-center">
              <p className="text-2xl font-bold text-status-approved">
                {mockComplaints.filter((c) => c.status === "resolved").length}
              </p>
              <p className="text-sm text-muted-foreground">Resolved</p>
            </CardContent>
          </Card>
        </div>

        {/* Complaints List */}
        <Card className="card-shadow">
          <CardHeader>
            <CardTitle>All Complaints</CardTitle>
            <CardDescription>Click on a complaint to view details and track status</CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y divide-border">
              {mockComplaints.map((complaint) => {
                const status = statusConfig[complaint.status];
                const priority = priorityConfig[complaint.priority];
                const StatusIcon = status.icon;

                return (
                  <Link
                    key={complaint.id}
                    to={`/citizen/complaints/${complaint.id}`}
                    className="flex items-center gap-4 p-4 hover:bg-muted/50 transition-colors group"
                  >
                    <div className={cn("p-2 rounded-lg", status.className)}>
                      <StatusIcon className="h-5 w-5" />
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xs font-mono text-muted-foreground">
                          {complaint.id}
                        </span>
                        <Badge variant="outline" className={cn("text-xs", priority.className)}>
                          {priority.label}
                        </Badge>
                      </div>
                      <h3 className="font-medium text-foreground truncate">
                        {complaint.subject}
                      </h3>
                      <div className="flex items-center gap-2 mt-1 text-sm text-muted-foreground">
                        <span>{complaint.category}</span>
                        <span>•</span>
                        <span>{complaint.date}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <Badge variant="outline" className={cn(status.className)}>
                        {status.label}
                      </Badge>
                      <ChevronRight className="h-5 w-5 text-muted-foreground group-hover:text-foreground transition-colors" />
                    </div>
                  </Link>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
