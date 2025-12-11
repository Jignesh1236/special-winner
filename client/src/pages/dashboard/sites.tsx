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
  Globe,
  ExternalLink,
  Eye,
  MoreVertical,
  Plus,
  Settings,
  Trash2,
} from "lucide-react";
import { Link } from "wouter";
import type { Site } from "@shared/schema";
import { format } from "date-fns";

const statusColors: Record<string, { variant: "default" | "secondary" | "outline" | "destructive"; label: string }> = {
  pending: { variant: "secondary", label: "Pending" },
  in_development: { variant: "default", label: "In Development" },
  preview_ready: { variant: "outline", label: "Preview Ready" },
  live: { variant: "default", label: "Live" },
  paused: { variant: "secondary", label: "Paused" },
  archived: { variant: "destructive", label: "Archived" },
};

export default function SitesPage() {
  const { data: sites, isLoading } = useQuery<Site[]>({
    queryKey: ["/api/sites"],
  });

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">My Sites</h1>
          <p className="text-muted-foreground mt-1">
            Manage and monitor all your websites in one place.
          </p>
        </div>
        <Button asChild data-testid="button-new-site">
          <Link href="/dashboard">
            <Plus className="mr-2 w-4 h-4" />
            New Site
          </Link>
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Globe className="w-5 h-5 text-primary" />
            All Sites
          </CardTitle>
          <CardDescription>
            View and manage all your website projects.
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
          ) : sites && sites.length > 0 ? (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Site</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Links</TableHead>
                  <TableHead>Delivery Date</TableHead>
                  <TableHead className="w-[50px]"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {sites.map((site) => {
                  const status = statusColors[site.status] || statusColors.pending;
                  return (
                    <TableRow key={site.id} data-testid={`row-site-${site.id}`}>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                            <Globe className="w-5 h-5 text-primary" />
                          </div>
                          <div>
                            <p className="font-medium" data-testid={`text-site-name-${site.id}`}>
                              {site.name}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              ID: {site.id.slice(0, 8)}
                            </p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant={status.variant} data-testid={`badge-status-${site.id}`}>
                          {status.label}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          {site.liveLink && (
                            <Button
                              variant="ghost"
                              size="sm"
                              asChild
                              data-testid={`button-live-${site.id}`}
                            >
                              <a href={site.liveLink} target="_blank" rel="noopener noreferrer">
                                <ExternalLink className="w-4 h-4 mr-1" />
                                Live
                              </a>
                            </Button>
                          )}
                          {site.previewLink && (
                            <Button
                              variant="ghost"
                              size="sm"
                              asChild
                              data-testid={`button-preview-${site.id}`}
                            >
                              <a href={site.previewLink} target="_blank" rel="noopener noreferrer">
                                <Eye className="w-4 h-4 mr-1" />
                                Preview
                              </a>
                            </Button>
                          )}
                          {!site.liveLink && !site.previewLink && (
                            <span className="text-sm text-muted-foreground">
                              Not available yet
                            </span>
                          )}
                        </div>
                      </TableCell>
                      <TableCell>
                        {site.deliveryDate ? (
                          <span className="text-sm">
                            {format(new Date(site.deliveryDate), "MMM dd, yyyy")}
                          </span>
                        ) : (
                          <span className="text-sm text-muted-foreground">TBD</span>
                        )}
                      </TableCell>
                      <TableCell>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button
                              variant="ghost"
                              size="icon"
                              data-testid={`button-site-menu-${site.id}`}
                            >
                              <MoreVertical className="w-4 h-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem>
                              <Settings className="mr-2 w-4 h-4" />
                              Settings
                            </DropdownMenuItem>
                            <DropdownMenuItem className="text-destructive">
                              <Trash2 className="mr-2 w-4 h-4" />
                              Archive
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
                <Globe className="w-8 h-8 text-muted-foreground" />
              </div>
              <h3 className="text-lg font-semibold mb-1">No sites yet</h3>
              <p className="text-sm text-muted-foreground mb-6 max-w-sm">
                Create your first website by describing your project requirements.
              </p>
              <Button asChild data-testid="button-create-first-site">
                <Link href="/dashboard">
                  <Plus className="mr-2 w-4 h-4" />
                  Create Your First Site
                </Link>
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
