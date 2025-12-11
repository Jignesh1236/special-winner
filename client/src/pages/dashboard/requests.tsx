import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Skeleton } from "@/components/ui/skeleton";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  FileText,
  MoreVertical,
  Plus,
  Eye,
  MessageSquare,
  Clock,
} from "lucide-react";
import { Link } from "wouter";
import type { Request } from "@shared/schema";
import { format } from "date-fns";

const statusColors: Record<string, { variant: "default" | "secondary" | "outline" | "destructive"; label: string }> = {
  received: { variant: "secondary", label: "Received" },
  in_review: { variant: "outline", label: "In Review" },
  awaiting_user_clarification: { variant: "destructive", label: "Needs Input" },
  approved: { variant: "default", label: "Approved" },
  development: { variant: "default", label: "In Development" },
  preview_ready: { variant: "outline", label: "Preview Ready" },
  delivered: { variant: "secondary", label: "Delivered" },
};

const priorityColors: Record<string, { variant: "default" | "secondary" | "outline" | "destructive"; label: string }> = {
  low: { variant: "secondary", label: "Low" },
  medium: { variant: "outline", label: "Medium" },
  high: { variant: "default", label: "High" },
  urgent: { variant: "destructive", label: "Urgent" },
};

const typeLabels: Record<string, string> = {
  new_site: "New Site",
  feature_request: "Feature Request",
  bug_fix: "Bug Fix",
  content_update: "Content Update",
  design_change: "Design Change",
  support: "Support",
};

export default function RequestsPage() {
  const { data: requests, isLoading } = useQuery<Request[]>({
    queryKey: ["/api/requests"],
  });

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Requests</h1>
          <p className="text-muted-foreground mt-1">
            Track your project requests and their progress.
          </p>
        </div>
        <Button asChild data-testid="button-new-request">
          <Link href="/dashboard">
            <Plus className="mr-2 w-4 h-4" />
            New Request
          </Link>
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="w-5 h-5 text-primary" />
            All Requests
          </CardTitle>
          <CardDescription>
            View and manage all your project requests.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="space-y-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex items-center gap-4">
                  <Skeleton className="h-12 w-12 rounded-lg" />
                  <div className="flex-1 space-y-2">
                    <Skeleton className="h-4 w-1/4" />
                    <Skeleton className="h-3 w-1/3" />
                  </div>
                  <Skeleton className="h-6 w-20" />
                </div>
              ))}
            </div>
          ) : requests && requests.length > 0 ? (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Request</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Priority</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Assigned To</TableHead>
                  <TableHead>Created</TableHead>
                  <TableHead className="w-[50px]"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {requests.map((request) => {
                  const status = statusColors[request.status] || statusColors.received;
                  const priority = priorityColors[request.priority] || priorityColors.medium;
                  return (
                    <TableRow key={request.id} data-testid={`row-request-${request.id}`}>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                            <FileText className="w-5 h-5 text-primary" />
                          </div>
                          <div>
                            <p className="font-medium" data-testid={`text-request-title-${request.id}`}>
                              {request.title}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              ID: {request.id.slice(0, 8)}
                            </p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <span className="text-sm">
                          {typeLabels[request.type] || request.type}
                        </span>
                      </TableCell>
                      <TableCell>
                        <Badge variant={priority.variant} data-testid={`badge-priority-${request.id}`}>
                          {priority.label}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Badge variant={status.variant} data-testid={`badge-status-${request.id}`}>
                          {status.label}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        {request.assignedTeam ? (
                          <span className="text-sm">{request.assignedTeam}</span>
                        ) : (
                          <span className="text-sm text-muted-foreground">Unassigned</span>
                        )}
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1 text-sm text-muted-foreground">
                          <Clock className="w-3 h-3" />
                          {request.createdAt
                            ? format(new Date(request.createdAt), "MMM dd")
                            : "-"}
                        </div>
                      </TableCell>
                      <TableCell>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button
                              variant="ghost"
                              size="icon"
                              data-testid={`button-request-menu-${request.id}`}
                            >
                              <MoreVertical className="w-4 h-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem>
                              <Eye className="mr-2 w-4 h-4" />
                              View Details
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <MessageSquare className="mr-2 w-4 h-4" />
                              Add Comment
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          ) : (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4">
                <FileText className="w-8 h-8 text-muted-foreground" />
              </div>
              <h3 className="text-lg font-semibold mb-1">No requests yet</h3>
              <p className="text-sm text-muted-foreground mb-6 max-w-sm">
                Submit your first project request to get started.
              </p>
              <Button asChild data-testid="button-create-first-request">
                <Link href="/dashboard">
                  <Plus className="mr-2 w-4 h-4" />
                  Create Your First Request
                </Link>
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
