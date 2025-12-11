import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Bot, Sparkles, Database, Globe, Zap, FileCode } from "lucide-react";
import { AIPlannerModal } from "@/components/AIPlannerModal";

const languages = [
  { value: "en", label: "English" },
  { value: "es", label: "Spanish" },
  { value: "fr", label: "French" },
  { value: "de", label: "German" },
  { value: "zh", label: "Chinese" },
  { value: "ja", label: "Japanese" },
];

const buildModes = [
  {
    id: "static",
    label: "Static Website",
    description: "Fast, SEO-friendly static pages. Perfect for landing pages and portfolios.",
    costLevel: "low",
    icon: FileCode,
  },
  {
    id: "dynamic",
    label: "Dynamic Application",
    description: "Full-stack application with database and server-side logic.",
    costLevel: "high",
    icon: Database,
  },
];

const databaseOptions = [
  { value: "mongodb", label: "MongoDB" },
  { value: "supabase", label: "Supabase" },
  { value: "postgres_cluster", label: "PostgreSQL Cluster" },
];

export default function DashboardHome() {
  const [requirements, setRequirements] = useState("");
  const [language, setLanguage] = useState("en");
  const [buildMode, setBuildMode] = useState("static");
  const [databaseOption, setDatabaseOption] = useState("supabase");
  const [showAIPlanner, setShowAIPlanner] = useState(false);

  const handleSubmit = () => {
    if (requirements.trim()) {
      setShowAIPlanner(true);
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Welcome Back</h1>
        <p className="text-muted-foreground mt-1">
          Describe your project and let our AI help you plan and build it.
        </p>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bot className="w-5 h-5 text-primary" />
                Project Requirements
              </CardTitle>
              <CardDescription>
                Describe your website or application in detail. The more information you provide, the better our AI can plan your project.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="requirements">Your Vision</Label>
                <Textarea
                  id="requirements"
                  placeholder="Describe your project in detail...

For example:
- I want to build an e-commerce website for selling handmade jewelry
- It should have a product catalog, shopping cart, and checkout
- I need user accounts for tracking orders
- The design should be elegant and feminine with soft colors"
                  className="min-h-[200px] text-base resize-none"
                  value={requirements}
                  onChange={(e) => setRequirements(e.target.value)}
                  data-testid="input-requirements"
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="language">Primary Language</Label>
                  <Select value={language} onValueChange={setLanguage}>
                    <SelectTrigger id="language" data-testid="select-language">
                      <SelectValue placeholder="Select language" />
                    </SelectTrigger>
                    <SelectContent>
                      {languages.map((lang) => (
                        <SelectItem key={lang.value} value={lang.value}>
                          {lang.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {buildMode === "dynamic" && (
                  <div className="space-y-2">
                    <Label htmlFor="database">Database</Label>
                    <Select value={databaseOption} onValueChange={setDatabaseOption}>
                      <SelectTrigger id="database" data-testid="select-database">
                        <SelectValue placeholder="Select database" />
                      </SelectTrigger>
                      <SelectContent>
                        {databaseOptions.map((db) => (
                          <SelectItem key={db.value} value={db.value}>
                            {db.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                )}
              </div>

              <div className="space-y-3">
                <Label>Build Mode</Label>
                <div className="grid sm:grid-cols-2 gap-4">
                  {buildModes.map((mode) => (
                    <div
                      key={mode.id}
                      className={`relative p-4 rounded-lg border-2 cursor-pointer transition-all ${
                        buildMode === mode.id
                          ? "border-primary bg-primary/5"
                          : "border-border hover:border-muted-foreground/50"
                      }`}
                      onClick={() => setBuildMode(mode.id)}
                      data-testid={`radio-build-${mode.id}`}
                    >
                      <div className="flex items-start gap-3">
                        <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                          buildMode === mode.id ? "bg-primary text-primary-foreground" : "bg-muted"
                        }`}>
                          <mode.icon className="w-5 h-5" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <p className="font-medium">{mode.label}</p>
                            <Badge variant={mode.costLevel === "low" ? "secondary" : "default"} className="text-xs">
                              {mode.costLevel === "low" ? "Budget Friendly" : "Premium"}
                            </Badge>
                          </div>
                          <p className="text-sm text-muted-foreground mt-1">
                            {mode.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <Button
                size="lg"
                className="w-full"
                onClick={handleSubmit}
                disabled={!requirements.trim()}
                data-testid="button-submit-requirements"
              >
                <Sparkles className="mr-2 w-4 h-4" />
                Open AI Planner
              </Button>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Zap className="w-4 h-4 text-primary" />
                Quick Stats
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Active Sites</span>
                <span className="font-semibold" data-testid="text-active-sites">0</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Pending Requests</span>
                <span className="font-semibold" data-testid="text-pending-requests">0</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">This Month</span>
                <span className="font-semibold">$0</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Globe className="w-4 h-4 text-primary" />
                Recent Activity
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col items-center justify-center py-8 text-center">
                <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center mb-3">
                  <Globe className="w-6 h-6 text-muted-foreground" />
                </div>
                <p className="text-sm text-muted-foreground">No recent activity</p>
                <p className="text-xs text-muted-foreground mt-1">
                  Your project updates will appear here
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <AIPlannerModal
        open={showAIPlanner}
        onOpenChange={setShowAIPlanner}
        requirements={requirements}
        language={language}
        buildMode={buildMode}
        databaseOption={buildMode === "dynamic" ? databaseOption : undefined}
      />
    </div>
  );
}
