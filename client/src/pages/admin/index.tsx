import { useQuery, useMutation } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Skeleton } from "@/components/ui/skeleton";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Shield,
  Users,
  FileText,
  Activity,
  MoreVertical,
  UserCheck,
  UserX,
  TrendingUp,
  Globe,
  Clock,
  AlertCircle,
  Check,
  X,
  Loader2,
} from "lucide-react";
import type { User, Request, AuditLog } from "@shared/schema";
import { format } from "date-fns";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

const workflowStates = [
  { id: "received", label: "Received", color: "secondary" },
  { id: "in_review", label: "In Review", color: "outline" },
  { id: "awaiting_user_clarification", label: "Needs Input", color: "destructive" },
  { id: "approved", label: "Approved", color: "default" },
  { id: "development", label: "Development", color: "default" },
  { id: "preview_ready", label: "Preview", color: "outline" },
  { id: "delivered", label: "Delivered", color: "secondary" },
] as const;

export default function AdminDashboard() {
  const { toast } = useToast();
  
  const { data: users, isLoading: usersLoading } = useQuery<User[]>({
    queryKey: ["/api/admin/users"],
  });

  const { data: requests, isLoading: requestsLoading } = useQuery<Request[]>({
    queryKey: ["/api/admin/requests"],
  });

  const { data: logs, isLoading: logsLoading } = useQuery<AuditLog[]>({
    queryKey: ["/api/admin/logs"],
  });

  const approveMutation = useMutation({
    mutationFn: async (requestId: string) => {
      const response = await apiRequest("POST", `/api/admin/requests/${requestId}/approve`);
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Request approved",
        description: "The site has been created and is now in development.",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/admin/requests"] });
      queryClient.invalidateQueries({ queryKey: ["/api/admin/logs"] });
    },
    onError: (error: Error) => {
      toast({
        title: "Failed to approve request",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const rejectMutation = useMutation({
    mutationFn: async (requestId: string) => {
      const response = await apiRequest("POST", `/api/admin/requests/${requestId}/reject`, {
        reason: "Request declined by admin",
      });
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Request rejected",
        description: "The request has been declined.",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/admin/requests"] });
      queryClient.invalidateQueries({ queryKey: ["/api/admin/logs"] });
    },
    onError: (error: Error) => {
      toast({
        title: "Failed to reject request",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const stats = [
    {
      title: "Total Users",
      value: users?.length || 0,
      icon: Users,
      trend: "+12%",
      trendUp: true,
    },
    {
      title: "Active Sites",
      value: 0,
      icon: Globe,
      trend: "+5%",
      trendUp: true,
    },
    {
      title: "Pending Requests",
      value: requests?.filter((r) => r.status === "received" || r.status === "in_review").length || 0,
      icon: FileText,
      trend: "-3%",
      trendUp: false,
    },
    {
      title: "Actions Today",
      value: logs?.filter((l) => {
        if (!l.createdAt) return false;
        const today = new Date();
        const logDate = new Date(l.createdAt);
        return logDate.toDateString() === today.toDateString();
      }).length || 0,
      icon: Activity,
      trend: "+8%",
      trendUp: true,
    },
  ];

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight flex items-center gap-3">
            <Shield className="w-8 h-8 text-primary" />
            Admin Dashboard
          </h1>
          <p className="text-muted-foreground mt-1">
            Manage users, requests, and system logs.
          </p>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                  <stat.icon className="w-6 h-6 text-primary" />
                </div>
                <div className={`flex items-center gap-1 text-sm ${
                  stat.trendUp ? "text-green-600" : "text-red-600"
                }`}>
                  <TrendingUp className={`w-4 h-4 ${!stat.trendUp && "rotate-180"}`} />
                  {stat.trend}
                </div>
              </div>
              <div className="mt-4">
                <p className="text-3xl font-bold" data-testid={`stat-${stat.title.toLowerCase().replace(/\s/g, "-")}`}>
                  {stat.value}
                </p>
                <p className="text-sm text-muted-foreground">{stat.title}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Tabs defaultValue="users" className="space-y-6">
        <TabsList>
          <TabsTrigger value="users" data-testid="admin-tab-users">
            <Users className="w-4 h-4 mr-2" />
            Users
          </TabsTrigger>
          <TabsTrigger value="requests" data-testid="admin-tab-requests">
            <FileText className="w-4 h-4 mr-2" />
            Requests
          </TabsTrigger>
          <TabsTrigger value="logs" data-testid="admin-tab-logs">
            <Activity className="w-4 h-4 mr-2" />
            Audit Logs
          </TabsTrigger>
        </TabsList>

        {/* Users Tab */}
        <TabsContent value="users">
          <Card>
            <CardHeader>
              <CardTitle>User Management</CardTitle>
              <CardDescription>
                View and manage all registered users.
              </CardDescription>
            </CardHeader>
            <CardContent>
              {usersLoading ? (
                <div className="space-y-4">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="flex items-center gap-4">
                      <Skeleton className="h-10 w-10 rounded-full" />
                      <div className="flex-1 space-y-2">
                        <Skeleton className="h-4 w-1/4" />
                        <Skeleton className="h-3 w-1/3" />
                      </div>
                    </div>
                  ))}
                </div>
              ) : users && users.length > 0 ? (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>User</TableHead>
                      <TableHead>Role</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Joined</TableHead>
                      <TableHead className="w-[50px]"></TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {users.map((user) => (
                      <TableRow key={user.id} data-testid={`row-admin-user-${user.id}`}>
                        <TableCell>
                          <div className="flex items-center gap-3">
                            <Avatar className="w-10 h-10">
                              <AvatarImage src={user.profileImageUrl || undefined} />
                              <AvatarFallback>
                                {user.firstName?.[0] || user.email?.[0]?.toUpperCase() || "U"}
                              </AvatarFallback>
                            </Avatar>
                            <div>
                              <p className="font-medium">
                                {user.firstName && user.lastName
                                  ? `${user.firstName} ${user.lastName}`
                                  : user.email}
                              </p>
                              <p className="text-xs text-muted-foreground">{user.email}</p>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant={user.role === "admin" || user.role === "super_admin" ? "default" : "secondary"}>
                            {user.role}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Badge variant={user.isActive ? "outline" : "destructive"}>
                            {user.isActive ? "Active" : "Inactive"}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          {user.createdAt
                            ? format(new Date(user.createdAt), "MMM dd, yyyy")
                            : "-"}
                        </TableCell>
                        <TableCell>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="icon">
                                <MoreVertical className="w-4 h-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem>
                                <UserCheck className="mr-2 w-4 h-4" />
                                Activate
                              </DropdownMenuItem>
                              <DropdownMenuItem className="text-destructive">
                                <UserX className="mr-2 w-4 h-4" />
                                Deactivate
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              ) : (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4">
                    <Users className="w-8 h-8 text-muted-foreground" />
                  </div>
                  <p className="text-sm text-muted-foreground">No users found</p>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Requests Tab */}
        <TabsContent value="requests">
          <Card>
            <CardHeader>
              <CardTitle>Request Management</CardTitle>
              <CardDescription>
                Manage project requests and their workflow states.
              </CardDescription>
            </CardHeader>
            <CardContent>
              {/* Workflow Kanban */}
              <div className="grid grid-cols-7 gap-4 mb-8">
                {workflowStates.map((state) => {
                  const count = requests?.filter((r) => r.status === state.id).length || 0;
                  return (
                    <div key={state.id} className="text-center">
                      <Badge variant={state.color as any} className="mb-2">
                        {state.label}
                      </Badge>
                      <p className="text-2xl font-bold">{count}</p>
                    </div>
                  );
                })}
              </div>

              {requestsLoading ? (
                <div className="space-y-4">
                  {[1, 2, 3].map((i) => (
                    <Skeleton key={i} className="h-16 w-full" />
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
                      <TableHead>Assigned</TableHead>
                      <TableHead className="w-[50px]"></TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {requests.map((request) => {
                      const canApprove = request.type === "new_site" && request.status === "received";
                      const isProcessing = approveMutation.isPending || rejectMutation.isPending;
                      
                      return (
                        <TableRow key={request.id} data-testid={`row-admin-request-${request.id}`}>
                          <TableCell>
                            <p className="font-medium">{request.title}</p>
                            <p className="text-xs text-muted-foreground">
                              ID: {request.id.slice(0, 8)}
                            </p>
                          </TableCell>
                          <TableCell>{request.type}</TableCell>
                          <TableCell>
                            <Badge variant={request.priority === "urgent" ? "destructive" : "secondary"}>
                              {request.priority}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <Badge variant="outline">{request.status}</Badge>
                          </TableCell>
                          <TableCell>
                            {request.assignedTeam || <span className="text-muted-foreground">-</span>}
                          </TableCell>
                          <TableCell>
                            {canApprove ? (
                              <div className="flex items-center gap-2">
                                <Button
                                  size="sm"
                                  onClick={() => approveMutation.mutate(request.id)}
                                  disabled={isProcessing}
                                  data-testid={`button-approve-${request.id}`}
                                >
                                  {approveMutation.isPending ? (
                                    <Loader2 className="w-4 h-4 animate-spin" />
                                  ) : (
                                    <Check className="w-4 h-4" />
                                  )}
                                </Button>
                                <Button
                                  size="sm"
                                  variant="destructive"
                                  onClick={() => rejectMutation.mutate(request.id)}
                                  disabled={isProcessing}
                                  data-testid={`button-reject-${request.id}`}
                                >
                                  {rejectMutation.isPending ? (
                                    <Loader2 className="w-4 h-4 animate-spin" />
                                  ) : (
                                    <X className="w-4 h-4" />
                                  )}
                                </Button>
                              </div>
                            ) : (
                              <Button variant="ghost" size="icon">
                                <MoreVertical className="w-4 h-4" />
                              </Button>
                            )}
                          </TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              ) : (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4">
                    <FileText className="w-8 h-8 text-muted-foreground" />
                  </div>
                  <p className="text-sm text-muted-foreground">No requests found</p>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Logs Tab */}
        <TabsContent value="logs">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Activity className="w-5 h-5 text-primary" />
                Audit Logs
              </CardTitle>
              <CardDescription>
                System activity and admin action logs.
              </CardDescription>
            </CardHeader>
            <CardContent>
              {logsLoading ? (
                <div className="space-y-4">
                  {[1, 2, 3].map((i) => (
                    <Skeleton key={i} className="h-12 w-full" />
                  ))}
                </div>
              ) : logs && logs.length > 0 ? (
                <div className="space-y-3">
                  {logs.slice(0, 20).map((log) => (
                    <div
                      key={log.id}
                      className="flex items-start gap-4 p-4 rounded-lg bg-muted/30"
                      data-testid={`log-entry-${log.id}`}
                    >
                      <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <Activity className="w-4 h-4 text-primary" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-sm">{log.action}</p>
                        <div className="flex items-center gap-2 mt-1 text-xs text-muted-foreground">
                          {log.entityType && (
                            <Badge variant="secondary" className="text-xs">
                              {log.entityType}
                            </Badge>
                          )}
                          {log.ipAddress && (
                            <span>IP: {log.ipAddress}</span>
                          )}
                        </div>
                      </div>
                      <div className="flex items-center gap-1 text-xs text-muted-foreground flex-shrink-0">
                        <Clock className="w-3 h-3" />
                        {log.createdAt
                          ? format(new Date(log.createdAt), "MMM dd, HH:mm")
                          : "-"}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4">
                    <Activity className="w-8 h-8 text-muted-foreground" />
                  </div>
                  <p className="text-sm text-muted-foreground">No logs found</p>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
