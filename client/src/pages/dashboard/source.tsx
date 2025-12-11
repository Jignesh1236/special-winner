import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  FolderOpen,
  Download,
  GitBranch,
  ExternalLink,
  Code2,
  FileCode,
  Lock,
} from "lucide-react";

export default function SourcePage() {
  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Source Code</h1>
          <p className="text-muted-foreground mt-1">
            Access and download the source code for your websites.
          </p>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FolderOpen className="w-5 h-5 text-primary" />
            Your Repositories
          </CardTitle>
          <CardDescription>
            Source code repositories for your website projects.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4">
              <Code2 className="w-8 h-8 text-muted-foreground" />
            </div>
            <h3 className="text-lg font-semibold mb-1">No source code yet</h3>
            <p className="text-sm text-muted-foreground mb-6 max-w-sm">
              Once your websites are built, you'll be able to access and download the source code here.
            </p>
          </div>
        </CardContent>
      </Card>

      <div className="grid md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Download className="w-5 h-5 text-primary" />
              Download Options
            </CardTitle>
            <CardDescription>
              Different ways to get your source code.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between p-4 rounded-lg bg-muted/50 border">
              <div className="flex items-center gap-3">
                <FileCode className="w-5 h-5 text-muted-foreground" />
                <div>
                  <p className="font-medium text-sm">ZIP Download</p>
                  <p className="text-xs text-muted-foreground">Download as a compressed archive</p>
                </div>
              </div>
              <Button variant="outline" size="sm" disabled data-testid="button-download-zip">
                Download
              </Button>
            </div>
            <div className="flex items-center justify-between p-4 rounded-lg bg-muted/50 border">
              <div className="flex items-center gap-3">
                <GitBranch className="w-5 h-5 text-muted-foreground" />
                <div>
                  <p className="font-medium text-sm">Git Clone</p>
                  <p className="text-xs text-muted-foreground">Clone via Git repository</p>
                </div>
              </div>
              <Button variant="outline" size="sm" disabled data-testid="button-git-clone">
                Copy URL
              </Button>
            </div>
            <div className="flex items-center justify-between p-4 rounded-lg bg-muted/50 border">
              <div className="flex items-center gap-3">
                <ExternalLink className="w-5 h-5 text-muted-foreground" />
                <div>
                  <p className="font-medium text-sm">GitHub Export</p>
                  <p className="text-xs text-muted-foreground">Export directly to GitHub</p>
                </div>
              </div>
              <Button variant="outline" size="sm" disabled data-testid="button-github-export">
                Connect
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Lock className="w-5 h-5 text-primary" />
              Source Access
            </CardTitle>
            <CardDescription>
              Your source code access level.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="p-4 rounded-lg bg-primary/5 border border-primary/20">
              <div className="flex items-center justify-between mb-2">
                <span className="font-medium">Current Plan</span>
                <Badge variant="secondary">Free</Badge>
              </div>
              <p className="text-sm text-muted-foreground">
                Upgrade to a paid plan to get full access to your source code, including:
              </p>
              <ul className="mt-3 space-y-2 text-sm">
                <li className="flex items-center gap-2 text-muted-foreground">
                  <Code2 className="w-4 h-4" />
                  Full source code download
                </li>
                <li className="flex items-center gap-2 text-muted-foreground">
                  <GitBranch className="w-4 h-4" />
                  Git repository access
                </li>
                <li className="flex items-center gap-2 text-muted-foreground">
                  <ExternalLink className="w-4 h-4" />
                  Third-party integrations
                </li>
              </ul>
              <Button className="w-full mt-4" data-testid="button-upgrade-source">
                Upgrade for Source Access
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
