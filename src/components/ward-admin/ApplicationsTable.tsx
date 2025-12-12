import { useState, useMemo } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Search, Filter, ChevronUp, ChevronDown, Eye, MoreHorizontal } from "lucide-react";
import { cn } from "@/lib/utils";
import { ApplicationDetailModal } from "./ApplicationDetailModal";

export type ApplicationStatus = "pending" | "under_review" | "processing" | "approved" | "rejected";

export interface Application {
  id: string;
  applicantName: string;
  serviceType: string;
  submittedDate: string;
  status: ApplicationStatus;
  priority: "normal" | "urgent";
  ward: string;
}

const mockApplications: Application[] = [
  { id: "APP-2024-00234", applicantName: "Amit Sharma", serviceType: "Birth Certificate", submittedDate: "2024-12-10", status: "pending", priority: "normal", ward: "Ward 1" },
  { id: "APP-2024-00233", applicantName: "Priya Patel", serviceType: "Marriage Registration", submittedDate: "2024-12-10", status: "under_review", priority: "urgent", ward: "Ward 1" },
  { id: "APP-2024-00232", applicantName: "Rajesh Kumar", serviceType: "Death Certificate", submittedDate: "2024-12-09", status: "processing", priority: "normal", ward: "Ward 1" },
  { id: "APP-2024-00231", applicantName: "Sunita Devi", serviceType: "Recommendation Letter", submittedDate: "2024-12-09", status: "approved", priority: "normal", ward: "Ward 1" },
  { id: "APP-2024-00230", applicantName: "Mohammad Ali", serviceType: "Land Inquiry", submittedDate: "2024-12-08", status: "rejected", priority: "normal", ward: "Ward 1" },
  { id: "APP-2024-00229", applicantName: "Kavita Singh", serviceType: "Birth Certificate", submittedDate: "2024-12-08", status: "pending", priority: "urgent", ward: "Ward 1" },
  { id: "APP-2024-00228", applicantName: "Deepak Verma", serviceType: "Marriage Registration", submittedDate: "2024-12-07", status: "under_review", priority: "normal", ward: "Ward 1" },
  { id: "APP-2024-00227", applicantName: "Anita Gupta", serviceType: "Recommendation Letter", submittedDate: "2024-12-07", status: "processing", priority: "normal", ward: "Ward 1" },
];

const statusConfig: Record<ApplicationStatus, { label: string; className: string }> = {
  pending: { label: "Pending", className: "bg-status-pending/10 text-status-pending border-status-pending/20" },
  under_review: { label: "Under Review", className: "bg-primary/10 text-primary border-primary/20" },
  processing: { label: "Processing", className: "bg-status-processing/10 text-status-processing border-status-processing/20" },
  approved: { label: "Approved", className: "bg-status-approved/10 text-status-approved border-status-approved/20" },
  rejected: { label: "Rejected", className: "bg-status-rejected/10 text-status-rejected border-status-rejected/20" },
};

const serviceTypes = ["All Services", "Birth Certificate", "Death Certificate", "Marriage Registration", "Recommendation Letter", "Land Inquiry"];
const statusOptions = ["All Status", "Pending", "Under Review", "Processing", "Approved", "Rejected"];

type SortField = "id" | "applicantName" | "serviceType" | "submittedDate" | "status";
type SortDirection = "asc" | "desc";

export function ApplicationsTable() {
  const [searchQuery, setSearchQuery] = useState("");
  const [serviceFilter, setServiceFilter] = useState("All Services");
  const [statusFilter, setStatusFilter] = useState("All Status");
  const [sortField, setSortField] = useState<SortField>("submittedDate");
  const [sortDirection, setSortDirection] = useState<SortDirection>("desc");
  const [selectedApplication, setSelectedApplication] = useState<Application | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortDirection("asc");
    }
  };

  const filteredAndSortedApplications = useMemo(() => {
    let result = [...mockApplications];

    // Search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (app) =>
          app.id.toLowerCase().includes(query) ||
          app.applicantName.toLowerCase().includes(query)
      );
    }

    // Service type filter
    if (serviceFilter !== "All Services") {
      result = result.filter((app) => app.serviceType === serviceFilter);
    }

    // Status filter
    if (statusFilter !== "All Status") {
      const statusKey = statusFilter.toLowerCase().replace(" ", "_") as ApplicationStatus;
      result = result.filter((app) => app.status === statusKey);
    }

    // Sort
    result.sort((a, b) => {
      let aValue = a[sortField];
      let bValue = b[sortField];

      if (sortField === "submittedDate") {
        aValue = new Date(a.submittedDate).getTime().toString();
        bValue = new Date(b.submittedDate).getTime().toString();
      }

      if (aValue < bValue) return sortDirection === "asc" ? -1 : 1;
      if (aValue > bValue) return sortDirection === "asc" ? 1 : -1;
      return 0;
    });

    return result;
  }, [searchQuery, serviceFilter, statusFilter, sortField, sortDirection]);

  const SortIcon = ({ field }: { field: SortField }) => {
    if (sortField !== field) return null;
    return sortDirection === "asc" ? (
      <ChevronUp className="h-4 w-4 ml-1" />
    ) : (
      <ChevronDown className="h-4 w-4 ml-1" />
    );
  };

  const openApplicationDetail = (application: Application) => {
    setSelectedApplication(application);
    setIsModalOpen(true);
  };

  return (
    <>
      <Card className="card-shadow">
        <CardHeader>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <CardTitle>Applications</CardTitle>
              <CardDescription>Manage and process citizen applications</CardDescription>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="text-sm">
                {filteredAndSortedApplications.length} applications
              </Badge>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {/* Filters */}
          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search by ID or applicant name..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={serviceFilter} onValueChange={setServiceFilter}>
              <SelectTrigger className="w-full sm:w-[180px]">
                <SelectValue placeholder="Service Type" />
              </SelectTrigger>
              <SelectContent>
                {serviceTypes.map((type) => (
                  <SelectItem key={type} value={type}>
                    {type}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-full sm:w-[150px]">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                {statusOptions.map((status) => (
                  <SelectItem key={status} value={status}>
                    {status}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Table */}
          <div className="rounded-lg border overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow className="bg-muted/50">
                  <TableHead
                    className="cursor-pointer hover:text-foreground"
                    onClick={() => handleSort("id")}
                  >
                    <div className="flex items-center">
                      Application ID
                      <SortIcon field="id" />
                    </div>
                  </TableHead>
                  <TableHead
                    className="cursor-pointer hover:text-foreground"
                    onClick={() => handleSort("applicantName")}
                  >
                    <div className="flex items-center">
                      Applicant
                      <SortIcon field="applicantName" />
                    </div>
                  </TableHead>
                  <TableHead
                    className="cursor-pointer hover:text-foreground"
                    onClick={() => handleSort("serviceType")}
                  >
                    <div className="flex items-center">
                      Service Type
                      <SortIcon field="serviceType" />
                    </div>
                  </TableHead>
                  <TableHead
                    className="cursor-pointer hover:text-foreground"
                    onClick={() => handleSort("submittedDate")}
                  >
                    <div className="flex items-center">
                      Submitted
                      <SortIcon field="submittedDate" />
                    </div>
                  </TableHead>
                  <TableHead
                    className="cursor-pointer hover:text-foreground"
                    onClick={() => handleSort("status")}
                  >
                    <div className="flex items-center">
                      Status
                      <SortIcon field="status" />
                    </div>
                  </TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredAndSortedApplications.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={6} className="text-center py-8 text-muted-foreground">
                      No applications found
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredAndSortedApplications.map((application) => {
                    const status = statusConfig[application.status];
                    return (
                      <TableRow key={application.id} className="hover:bg-muted/50">
                        <TableCell className="font-mono text-sm">
                          <div className="flex items-center gap-2">
                            {application.id}
                            {application.priority === "urgent" && (
                              <Badge variant="destructive" className="text-[10px] px-1.5 py-0">
                                Urgent
                              </Badge>
                            )}
                          </div>
                        </TableCell>
                        <TableCell className="font-medium">{application.applicantName}</TableCell>
                        <TableCell>{application.serviceType}</TableCell>
                        <TableCell>
                          {new Date(application.submittedDate).toLocaleDateString("en-US", {
                            month: "short",
                            day: "numeric",
                            year: "numeric",
                          })}
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline" className={cn(status.className)}>
                            {status.label}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          <Button
                            variant="ghost"
                            size="sm"
                            className="gap-2"
                            onClick={() => openApplicationDetail(application)}
                          >
                            <Eye className="h-4 w-4" />
                            View
                          </Button>
                        </TableCell>
                      </TableRow>
                    );
                  })
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      <ApplicationDetailModal
        application={selectedApplication}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </>
  );
}
