import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import {
  Bot,
  Sparkles,
  Check,
  Edit3,
  Send,
  Loader2,
  Layers,
  Database,
  Code2,
  Palette,
  Server,
  Eye,
} from "lucide-react";
import { useMutation } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

interface AIPlannerModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  requirements: string;
  language: string;
  buildMode: string;
  databaseOption?: string;
}

interface ArchitecturePlan {
  summary: string;
  techStack: string[];
  features: { name: string; description: string }[];
  pages: { name: string; description: string }[];
  timeline: string;
  estimatedCost: string;
}

const defaultPlan: ArchitecturePlan = {
  summary: "",
  techStack: [],
  features: [],
  pages: [],
  timeline: "",
  estimatedCost: "",
};

export function AIPlannerModal({
  open,
  onOpenChange,
  requirements,
  language,
  buildMode,
  databaseOption,
}: AIPlannerModalProps) {
  const [plan, setPlan] = useState<ArchitecturePlan>(defaultPlan);
  const [isEditing, setIsEditing] = useState(false);
  const [editedPlan, setEditedPlan] = useState("");
  const [hasGenerated, setHasGenerated] = useState(false);
  const { toast } = useToast();

  const generatePlanMutation = useMutation({
    mutationFn: async (): Promise<ArchitecturePlan> => {
      const response = await apiRequest("POST", "/api/ai/generate-plan", {
        requirements,
        language,
        buildMode,
        databaseOption,
      });
      return await response.json();
    },
    onSuccess: (data) => {
      setPlan(data);
      setHasGenerated(true);
    },
    onError: (error: Error) => {
      toast({
        title: "Failed to generate plan",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const submitPlanMutation = useMutation({
    mutationFn: async (action: "build" | "preview") => {
      await apiRequest("POST", "/api/requests", {
        type: "new_site",
        priority: action === "build" ? "high" : "medium",
        title: `New Site Request - ${new Date().toLocaleDateString()}`,
        description: plan.summary,
        requirements,
        buildMode,
        databaseOption,
        language,
        architecturePlan: plan,
      });
    },
    onSuccess: (_, action) => {
      toast({
        title: "Request submitted successfully",
        description: "Your request has been sent for admin approval. You can track it in the Requests section.",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/requests"] });
      onOpenChange(false);
    },
    onError: (error: Error) => {
      toast({
        title: "Failed to submit request",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const handleGeneratePlan = () => {
    generatePlanMutation.mutate();
  };

  const handleSaveEdit = () => {
    try {
      const parsed = JSON.parse(editedPlan);
      setPlan(parsed);
      setIsEditing(false);
    } catch {
      toast({
        title: "Invalid JSON",
        description: "Please check your edits and try again.",
        variant: "destructive",
      });
    }
  };

  const isLoading = generatePlanMutation.isPending;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-5xl h-[90vh] flex flex-col p-0">
        <DialogHeader className="px-6 py-4 border-b">
          <DialogTitle className="flex items-center gap-2 text-2xl">
            <Bot className="w-6 h-6 text-primary" />
            AI Planning Assistant
          </DialogTitle>
          <DialogDescription>
            Review and refine your project architecture plan before submission.
          </DialogDescription>
        </DialogHeader>

        <div className="flex-1 flex overflow-hidden">
          {/* Left Panel - Requirements */}
          <div className="w-1/2 border-r flex flex-col">
            <div className="p-4 border-b bg-muted/30">
              <h3 className="font-semibold flex items-center gap-2">
                <Edit3 className="w-4 h-4" />
                Your Requirements
              </h3>
            </div>
            <ScrollArea className="flex-1 p-4">
              <div className="space-y-4">
                <div className="p-4 rounded-lg bg-muted/50">
                  <p className="text-sm whitespace-pre-wrap">{requirements}</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary">
                    Language: {language.toUpperCase()}
                  </Badge>
                  <Badge variant="secondary">
                    Mode: {buildMode === "static" ? "Static" : "Dynamic"}
                  </Badge>
                  {databaseOption && (
                    <Badge variant="secondary">
                      DB: {databaseOption}
                    </Badge>
                  )}
                </div>

                {!hasGenerated && (
                  <Button
                    className="w-full"
                    size="lg"
                    onClick={handleGeneratePlan}
                    disabled={isLoading}
                    data-testid="button-generate-plan"
                  >
                    {isLoading ? (
                      <>
                        <Loader2 className="mr-2 w-4 h-4 animate-spin" />
                        Generating Plan...
                      </>
                    ) : (
                      <>
                        <Sparkles className="mr-2 w-4 h-4" />
                        Generate Architecture Plan
                      </>
                    )}
                  </Button>
                )}
              </div>
            </ScrollArea>
          </div>

          {/* Right Panel - AI Generated Plan */}
          <div className="w-1/2 flex flex-col">
            <div className="p-4 border-b bg-muted/30 flex items-center justify-between">
              <h3 className="font-semibold flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-primary" />
                Architecture Plan
              </h3>
              {hasGenerated && !isEditing && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    setEditedPlan(JSON.stringify(plan, null, 2));
                    setIsEditing(true);
                  }}
                  data-testid="button-edit-plan"
                >
                  <Edit3 className="w-4 h-4 mr-1" />
                  Edit
                </Button>
              )}
            </div>

            <ScrollArea className="flex-1 p-4">
              {isLoading ? (
                <div className="flex flex-col items-center justify-center h-full py-12">
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                    <Loader2 className="w-8 h-8 text-primary animate-spin" />
                  </div>
                  <p className="text-lg font-medium">Analyzing your requirements...</p>
                  <p className="text-sm text-muted-foreground mt-1">
                    Our AI is creating the perfect architecture for your project
                  </p>
                </div>
              ) : !hasGenerated ? (
                <div className="flex flex-col items-center justify-center h-full py-12 text-center">
                  <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4">
                    <Bot className="w-8 h-8 text-muted-foreground" />
                  </div>
                  <p className="text-lg font-medium">Ready to plan your project</p>
                  <p className="text-sm text-muted-foreground mt-1 max-w-xs">
                    Click "Generate Architecture Plan" to get AI-powered recommendations
                  </p>
                </div>
              ) : isEditing ? (
                <div className="space-y-4">
                  <Textarea
                    className="font-mono text-xs min-h-[400px]"
                    value={editedPlan}
                    onChange={(e) => setEditedPlan(e.target.value)}
                    data-testid="input-edit-plan"
                  />
                  <div className="flex gap-2">
                    <Button onClick={handleSaveEdit} data-testid="button-save-plan">
                      <Check className="mr-2 w-4 h-4" />
                      Save Changes
                    </Button>
                    <Button variant="outline" onClick={() => setIsEditing(false)}>
                      Cancel
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="space-y-6">
                  {/* Summary */}
                  <div>
                    <h4 className="font-semibold mb-2">Project Summary</h4>
                    <p className="text-sm text-muted-foreground">{plan.summary}</p>
                  </div>

                  <Separator />

                  {/* Tech Stack */}
                  <div>
                    <h4 className="font-semibold mb-3 flex items-center gap-2">
                      <Code2 className="w-4 h-4 text-primary" />
                      Technology Stack
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {(plan.techStack || []).map((tech, i) => (
                        <Badge key={i} variant="outline">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <Separator />

                  {/* Features */}
                  <div>
                    <h4 className="font-semibold mb-3 flex items-center gap-2">
                      <Layers className="w-4 h-4 text-primary" />
                      Core Features
                    </h4>
                    <div className="space-y-2">
                      {(plan.features || []).map((feature, i) => (
                        <Card key={i} className="bg-muted/30">
                          <CardContent className="p-3">
                            <p className="font-medium text-sm">{feature.name}</p>
                            <p className="text-xs text-muted-foreground mt-1">
                              {feature.description}
                            </p>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </div>

                  <Separator />

                  {/* Pages */}
                  <div>
                    <h4 className="font-semibold mb-3 flex items-center gap-2">
                      <Palette className="w-4 h-4 text-primary" />
                      Pages & Views
                    </h4>
                    <div className="grid grid-cols-2 gap-2">
                      {(plan.pages || []).map((page, i) => (
                        <div
                          key={i}
                          className="p-3 rounded-lg border bg-background"
                        >
                          <p className="font-medium text-sm">{page.name}</p>
                          <p className="text-xs text-muted-foreground mt-1">
                            {page.description}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <Separator />

                  {/* Timeline & Cost */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 rounded-lg bg-primary/5 border border-primary/20">
                      <div className="flex items-center gap-2 mb-2">
                        <Server className="w-4 h-4 text-primary" />
                        <span className="font-medium text-sm">Timeline</span>
                      </div>
                      <p className="text-lg font-semibold">{plan.timeline}</p>
                    </div>
                    <div className="p-4 rounded-lg bg-primary/5 border border-primary/20">
                      <div className="flex items-center gap-2 mb-2">
                        <Database className="w-4 h-4 text-primary" />
                        <span className="font-medium text-sm">Estimated Cost</span>
                      </div>
                      <p className="text-lg font-semibold">{plan.estimatedCost}</p>
                    </div>
                  </div>
                </div>
              )}
            </ScrollArea>
          </div>
        </div>

        {/* Footer Actions */}
        {hasGenerated && !isEditing && (
          <div className="px-6 py-4 border-t bg-muted/30 flex items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Check className="w-4 h-4 text-green-500" />
              Plan generated successfully
            </div>
            <div className="flex items-center gap-3">
              <Button
                variant="outline"
                onClick={() => submitPlanMutation.mutate("preview")}
                disabled={submitPlanMutation.isPending}
                data-testid="button-submit-preview"
              >
                <Eye className="mr-2 w-4 h-4" />
                Submit for Preview
                <Badge variant="secondary" className="ml-2">Low Cost</Badge>
              </Button>
              <Button
                onClick={() => submitPlanMutation.mutate("build")}
                disabled={submitPlanMutation.isPending}
                data-testid="button-submit-build"
              >
                {submitPlanMutation.isPending ? (
                  <Loader2 className="mr-2 w-4 h-4 animate-spin" />
                ) : (
                  <Send className="mr-2 w-4 h-4" />
                )}
                Submit to Build
                <Badge className="ml-2">High Priority</Badge>
              </Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
