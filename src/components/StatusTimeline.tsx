import { cn } from "@/lib/utils";
import { Check, Clock, User, Wrench, CheckCircle2 } from "lucide-react";

export type ComplaintStatus = "submitted" | "assigned" | "in_progress" | "resolved";

interface TimelineStage {
  status: ComplaintStatus;
  label: string;
  date?: string;
  note?: string;
  officer?: string;
}

interface StatusTimelineProps {
  currentStatus: ComplaintStatus;
  stages: TimelineStage[];
}

const statusConfig: Record<ComplaintStatus, { icon: React.ElementType; color: string }> = {
  submitted: { icon: Clock, color: "bg-status-pending" },
  assigned: { icon: User, color: "bg-primary" },
  in_progress: { icon: Wrench, color: "bg-status-processing" },
  resolved: { icon: CheckCircle2, color: "bg-status-approved" },
};

const statusOrder: ComplaintStatus[] = ["submitted", "assigned", "in_progress", "resolved"];

export const StatusTimeline = ({ currentStatus, stages }: StatusTimelineProps) => {
  const currentIndex = statusOrder.indexOf(currentStatus);

  return (
    <div className="space-y-0">
      {statusOrder.map((status, index) => {
        const stage = stages.find((s) => s.status === status);
        const isCompleted = index < currentIndex;
        const isCurrent = index === currentIndex;
        const isPending = index > currentIndex;
        const config = statusConfig[status];
        const Icon = config.icon;

        return (
          <div key={status} className="flex gap-4">
            {/* Timeline line and dot */}
            <div className="flex flex-col items-center">
              <div
                className={cn(
                  "w-10 h-10 rounded-full flex items-center justify-center transition-all",
                  isCompleted && "bg-status-approved text-white",
                  isCurrent && cn(config.color, "text-white ring-4 ring-offset-2 ring-offset-background", 
                    status === "resolved" ? "ring-status-approved/30" : "ring-primary/30"),
                  isPending && "bg-muted text-muted-foreground"
                )}
              >
                {isCompleted ? <Check className="h-5 w-5" /> : <Icon className="h-5 w-5" />}
              </div>
              {index < statusOrder.length - 1 && (
                <div
                  className={cn(
                    "w-0.5 h-16 transition-all",
                    isCompleted ? "bg-status-approved" : "bg-muted"
                  )}
                />
              )}
            </div>

            {/* Content */}
            <div className={cn("pb-8 flex-1", index === statusOrder.length - 1 && "pb-0")}>
              <div className="flex items-center gap-2">
                <h4
                  className={cn(
                    "font-semibold capitalize",
                    isPending && "text-muted-foreground"
                  )}
                >
                  {status.replace("_", " ")}
                </h4>
                {isCurrent && (
                  <span className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded-full">
                    Current
                  </span>
                )}
              </div>
              {stage?.date && (
                <p className="text-sm text-muted-foreground mt-1">{stage.date}</p>
              )}
              {stage?.officer && (
                <p className="text-sm text-foreground mt-1">
                  <span className="text-muted-foreground">Assigned to:</span> {stage.officer}
                </p>
              )}
              {stage?.note && (
                <p className="text-sm text-muted-foreground mt-2 bg-muted/50 p-3 rounded-lg">
                  {stage.note}
                </p>
              )}
              {isPending && (
                <p className="text-sm text-muted-foreground mt-1">Pending</p>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};
