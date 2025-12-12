import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { FileUpload } from "@/components/forms/FileUpload";
import { useToast } from "@/hooks/use-toast";
import { 
  User, Calendar, FileText, MapPin, Phone, Mail, 
  CheckCircle2, XCircle, Clock, Send, Upload, AlertTriangle
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { Application, ApplicationStatus } from "./ApplicationsTable";
import { StatusTimeline } from "@/components/StatusTimeline";

interface ApplicationDetailModalProps {
  application: Application | null;
  isOpen: boolean;
  onClose: () => void;
}

const statusConfig: Record<ApplicationStatus, { label: string; className: string }> = {
  pending: { label: "Pending", className: "bg-status-pending/10 text-status-pending border-status-pending/20" },
  under_review: { label: "Under Review", className: "bg-primary/10 text-primary border-primary/20" },
  processing: { label: "Processing", className: "bg-status-processing/10 text-status-processing border-status-processing/20" },
  approved: { label: "Approved", className: "bg-status-approved/10 text-status-approved border-status-approved/20" },
  rejected: { label: "Rejected", className: "bg-status-rejected/10 text-status-rejected border-status-rejected/20" },
};

// Mock detailed application data
const mockApplicationDetails = {
  applicantName: "Amit Sharma",
  fatherName: "Rajendra Sharma",
  motherName: "Sunita Sharma",
  email: "amit.sharma@email.com",
  phone: "+91 98765 43210",
  address: "123, Green Park Colony, Ward 1, Central Area",
  dateOfBirth: "1990-05-15",
  purpose: "Passport Application",
  documents: [
    { name: "Aadhar Card.pdf", size: "245 KB" },
    { name: "Hospital Birth Record.pdf", size: "1.2 MB" },
    { name: "Parent ID Proof.pdf", size: "890 KB" },
  ],
};

const applicationStages = [
  { status: "submitted" as const, label: "Submitted", date: "December 10, 2024 at 2:30 PM" },
  { status: "assigned" as const, label: "Assigned" },
  { status: "in_progress" as const, label: "In Progress" },
  { status: "resolved" as const, label: "Completed" },
];

export function ApplicationDetailModal({ application, isOpen, onClose }: ApplicationDetailModalProps) {
  const { toast } = useToast();
  const [comment, setComment] = useState("");
  const [signedDocument, setSignedDocument] = useState<File[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);

  if (!application) return null;

  const status = statusConfig[application.status];

  const handleApprove = async () => {
    if (!signedDocument.length) {
      toast({
        title: "Document Required",
        description: "Please upload the signed document before approving.",
        variant: "destructive",
      });
      return;
    }

    setIsProcessing(true);
    await new Promise((resolve) => setTimeout(resolve, 1500));
    
    toast({
      title: "Application Approved",
      description: `Application ${application.id} has been approved successfully.`,
    });
    
    setIsProcessing(false);
    setComment("");
    setSignedDocument([]);
    onClose();
  };

  const handleReject = async () => {
    if (!comment.trim()) {
      toast({
        title: "Comment Required",
        description: "Please provide a reason for rejection.",
        variant: "destructive",
      });
      return;
    }

    setIsProcessing(true);
    await new Promise((resolve) => setTimeout(resolve, 1500));
    
    toast({
      title: "Application Rejected",
      description: `Application ${application.id} has been rejected.`,
    });
    
    setIsProcessing(false);
    setComment("");
    onClose();
  };

  const handleSendForReview = async () => {
    setIsProcessing(true);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    
    toast({
      title: "Sent for Review",
      description: `Application ${application.id} has been sent for additional review.`,
    });
    
    setIsProcessing(false);
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <div>
              <DialogTitle className="text-xl flex items-center gap-3">
                {application.id}
                {application.priority === "urgent" && (
                  <Badge variant="destructive" className="gap-1">
                    <AlertTriangle className="h-3 w-3" />
                    Urgent
                  </Badge>
                )}
              </DialogTitle>
              <DialogDescription className="mt-1">
                {application.serviceType} Application
              </DialogDescription>
            </div>
            <Badge variant="outline" className={cn("text-sm", status.className)}>
              {status.label}
            </Badge>
          </div>
        </DialogHeader>

        <Tabs defaultValue="details" className="mt-4">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="details">Details</TabsTrigger>
            <TabsTrigger value="documents">Documents</TabsTrigger>
            <TabsTrigger value="timeline">Timeline</TabsTrigger>
          </TabsList>

          <TabsContent value="details" className="space-y-6 mt-4">
            {/* Applicant Information */}
            <div className="space-y-4">
              <h3 className="font-semibold text-foreground flex items-center gap-2">
                <User className="h-4 w-4" />
                Applicant Information
              </h3>
              <div className="grid sm:grid-cols-2 gap-4 bg-muted/50 p-4 rounded-lg">
                <div>
                  <p className="text-sm text-muted-foreground">Full Name</p>
                  <p className="font-medium">{mockApplicationDetails.applicantName}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Father's Name</p>
                  <p className="font-medium">{mockApplicationDetails.fatherName}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Mother's Name</p>
                  <p className="font-medium">{mockApplicationDetails.motherName}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Date of Birth</p>
                  <p className="font-medium">
                    {new Date(mockApplicationDetails.dateOfBirth).toLocaleDateString("en-US", {
                      month: "long",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </p>
                </div>
              </div>
            </div>

            {/* Contact Information */}
            <div className="space-y-4">
              <h3 className="font-semibold text-foreground">Contact Information</h3>
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="flex items-center gap-3 bg-muted/50 p-3 rounded-lg">
                  <Mail className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <p className="text-sm text-muted-foreground">Email</p>
                    <p className="font-medium">{mockApplicationDetails.email}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 bg-muted/50 p-3 rounded-lg">
                  <Phone className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <p className="text-sm text-muted-foreground">Phone</p>
                    <p className="font-medium">{mockApplicationDetails.phone}</p>
                  </div>
                </div>
              </div>
              <div className="flex items-start gap-3 bg-muted/50 p-3 rounded-lg">
                <MapPin className="h-5 w-5 text-muted-foreground mt-0.5" />
                <div>
                  <p className="text-sm text-muted-foreground">Address</p>
                  <p className="font-medium">{mockApplicationDetails.address}</p>
                </div>
              </div>
            </div>

            {/* Application Details */}
            <div className="space-y-4">
              <h3 className="font-semibold text-foreground flex items-center gap-2">
                <FileText className="h-4 w-4" />
                Application Details
              </h3>
              <div className="grid sm:grid-cols-2 gap-4 bg-muted/50 p-4 rounded-lg">
                <div>
                  <p className="text-sm text-muted-foreground">Service Type</p>
                  <p className="font-medium">{application.serviceType}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Submitted Date</p>
                  <p className="font-medium">
                    {new Date(application.submittedDate).toLocaleDateString("en-US", {
                      month: "long",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Purpose</p>
                  <p className="font-medium">{mockApplicationDetails.purpose}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Ward</p>
                  <p className="font-medium">{application.ward}</p>
                </div>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="documents" className="space-y-6 mt-4">
            {/* Submitted Documents */}
            <div className="space-y-4">
              <h3 className="font-semibold text-foreground">Submitted Documents</h3>
              <div className="space-y-2">
                {mockApplicationDetails.documents.map((doc, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-3 bg-muted/50 rounded-lg"
                  >
                    <div className="flex items-center gap-3">
                      <FileText className="h-5 w-5 text-primary" />
                      <div>
                        <p className="font-medium text-sm">{doc.name}</p>
                        <p className="text-xs text-muted-foreground">{doc.size}</p>
                      </div>
                    </div>
                    <Button variant="ghost" size="sm">
                      View
                    </Button>
                  </div>
                ))}
              </div>
            </div>

            {/* Upload Signed Document */}
            {application.status !== "approved" && application.status !== "rejected" && (
              <div className="space-y-4">
                <Separator />
                <h3 className="font-semibold text-foreground flex items-center gap-2">
                  <Upload className="h-4 w-4" />
                  Upload Signed Document
                </h3>
                <FileUpload
                  label="Signed Certificate/Document"
                  accept=".pdf"
                  maxSize={10}
                  onChange={setSignedDocument}
                />
              </div>
            )}
          </TabsContent>

          <TabsContent value="timeline" className="mt-4">
            <div className="py-4">
              <StatusTimeline
                currentStatus={application.status === "pending" ? "submitted" : application.status === "under_review" ? "assigned" : application.status === "processing" ? "in_progress" : "resolved"}
                stages={applicationStages}
              />
            </div>
          </TabsContent>
        </Tabs>

        {/* Action Section */}
        {application.status !== "approved" && application.status !== "rejected" && (
          <>
            <Separator className="my-4" />
            <div className="space-y-4">
              <div>
                <Label htmlFor="comment">Officer Comment</Label>
                <Textarea
                  id="comment"
                  placeholder="Add a comment or note about this application..."
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  className="mt-2"
                />
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <Button
                  variant="outline"
                  className="flex-1 gap-2"
                  onClick={handleSendForReview}
                  disabled={isProcessing}
                >
                  <Send className="h-4 w-4" />
                  Send for Review
                </Button>
                <Button
                  variant="destructive"
                  className="flex-1 gap-2"
                  onClick={handleReject}
                  disabled={isProcessing}
                >
                  <XCircle className="h-4 w-4" />
                  Reject
                </Button>
                <Button
                  className="flex-1 gap-2 bg-status-approved hover:bg-status-approved/90"
                  onClick={handleApprove}
                  disabled={isProcessing}
                >
                  <CheckCircle2 className="h-4 w-4" />
                  Approve
                </Button>
              </div>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
