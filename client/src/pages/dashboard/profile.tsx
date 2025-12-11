import { useState, useEffect } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  User,
  Palette,
  Layout,
  Image,
  Link2,
  GripVertical,
  Eye,
  Save,
  Loader2,
  Check,
  Sun,
  Moon,
  Sparkles,
  Minus,
  Box,
  Columns,
} from "lucide-react";
import { SiLinkedin, SiGithub, SiInstagram } from "react-icons/si";
import { Globe, Twitter } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import type { UserProfile, SocialLinks as SocialLinksType } from "@shared/schema";

const themes = [
  { id: "light_theme", label: "Light", icon: Sun, color: "bg-white" },
  { id: "dark_theme", label: "Dark", icon: Moon, color: "bg-zinc-900" },
  { id: "gradient_theme", label: "Gradient", icon: Sparkles, color: "bg-gradient-to-br from-blue-500 to-purple-600" },
  { id: "minimal_theme", label: "Minimal", icon: Minus, color: "bg-zinc-100" },
  { id: "enterprise_theme", label: "Enterprise", icon: Box, color: "bg-slate-800" },
];

const layouts = [
  { id: "standard_layout", label: "Standard", icon: Layout },
  { id: "compact_layout", label: "Compact", icon: Minus },
  { id: "card_layout", label: "Card", icon: Box },
  { id: "two_column_layout", label: "Two Column", icon: Columns },
];

const presetBanners = [
  { id: "abstract", label: "Abstract", gradient: "from-violet-500 via-purple-500 to-fuchsia-500" },
  { id: "modern", label: "Modern", gradient: "from-cyan-500 via-blue-500 to-indigo-500" },
  { id: "tech", label: "Tech", gradient: "from-emerald-500 via-teal-500 to-cyan-500" },
  { id: "minimal", label: "Minimal", gradient: "from-gray-400 via-gray-500 to-gray-600" },
  { id: "geometric", label: "Geometric", gradient: "from-orange-500 via-red-500 to-pink-500" },
];

const sections = [
  { id: "skills", label: "Skills" },
  { id: "portfolio", label: "Portfolio" },
  { id: "social_links", label: "Social Links" },
  { id: "experience", label: "Experience" },
  { id: "achievements", label: "Achievements" },
];

const socialLinksSchema = z.object({
  linkedin: z.string().url().optional().or(z.literal("")),
  twitter: z.string().url().optional().or(z.literal("")),
  github: z.string().url().optional().or(z.literal("")),
  instagram: z.string().url().optional().or(z.literal("")),
  websiteUrl: z.string().url().optional().or(z.literal("")),
});

type SocialLinksFormData = z.infer<typeof socialLinksSchema>;

export default function ProfilePage() {
  const { user } = useAuth();
  const { toast } = useToast();

  const [selectedTheme, setSelectedTheme] = useState("light_theme");
  const [selectedLayout, setSelectedLayout] = useState("standard_layout");
  const [selectedBanner, setSelectedBanner] = useState("abstract");
  const [enabledSections, setEnabledSections] = useState<string[]>(["skills", "portfolio", "social_links"]);
  const [sectionsOrder, setSectionsOrder] = useState<string[]>(["skills", "portfolio", "social_links", "experience", "achievements"]);
  const [privacySettings, setPrivacySettings] = useState({
    activityVisibility: true,
    emailNotifications: true,
    securityAlerts: true,
  });

  const { data: profile } = useQuery<UserProfile>({
    queryKey: ["/api/profile"],
  });

  const { data: socialLinks } = useQuery<SocialLinksType>({
    queryKey: ["/api/social-links"],
  });

  useEffect(() => {
    if (profile) {
      setSelectedTheme(profile.theme || "light_theme");
      setSelectedLayout(profile.layout || "standard_layout");
      setSelectedBanner(profile.presetBanner || "abstract");
      setEnabledSections(profile.enabledSections || ["skills", "portfolio", "social_links"]);
      setSectionsOrder(profile.sectionsOrder || sections.map(s => s.id));
      setPrivacySettings({
        activityVisibility: profile.activityVisibility ?? true,
        emailNotifications: profile.emailNotifications ?? true,
        securityAlerts: profile.securityAlerts ?? true,
      });
    }
  }, [profile]);

  const socialLinksForm = useForm<SocialLinksFormData>({
    resolver: zodResolver(socialLinksSchema),
    defaultValues: {
      linkedin: "",
      twitter: "",
      github: "",
      instagram: "",
      websiteUrl: "",
    },
  });

  useEffect(() => {
    if (socialLinks) {
      socialLinksForm.reset({
        linkedin: socialLinks.linkedin || "",
        twitter: socialLinks.twitter || "",
        github: socialLinks.github || "",
        instagram: socialLinks.instagram || "",
        websiteUrl: socialLinks.websiteUrl || "",
      });
    }
  }, [socialLinks, socialLinksForm]);

  const saveProfileMutation = useMutation({
    mutationFn: async () => {
      await apiRequest("PATCH", "/api/profile", {
        theme: selectedTheme,
        layout: selectedLayout,
        presetBanner: selectedBanner,
        enabledSections,
        sectionsOrder,
        ...privacySettings,
      });
    },
    onSuccess: () => {
      toast({ title: "Profile customization saved" });
      queryClient.invalidateQueries({ queryKey: ["/api/profile"] });
    },
    onError: (error: Error) => {
      toast({ title: "Failed to save", description: error.message, variant: "destructive" });
    },
  });

  const saveSocialLinksMutation = useMutation({
    mutationFn: async (data: SocialLinksFormData) => {
      await apiRequest("PATCH", "/api/social-links", data);
    },
    onSuccess: () => {
      toast({ title: "Social links saved" });
      queryClient.invalidateQueries({ queryKey: ["/api/social-links"] });
    },
    onError: (error: Error) => {
      toast({ title: "Failed to save", description: error.message, variant: "destructive" });
    },
  });

  const toggleSection = (sectionId: string) => {
    setEnabledSections((prev) =>
      prev.includes(sectionId)
        ? prev.filter((s) => s !== sectionId)
        : [...prev, sectionId]
    );
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Profile Customization</h1>
          <p className="text-muted-foreground mt-1">
            Personalize your profile appearance and settings.
          </p>
        </div>
        <Button
          onClick={() => saveProfileMutation.mutate()}
          disabled={saveProfileMutation.isPending}
          data-testid="button-save-profile"
        >
          {saveProfileMutation.isPending ? (
            <Loader2 className="mr-2 w-4 h-4 animate-spin" />
          ) : (
            <Save className="mr-2 w-4 h-4" />
          )}
          Save Changes
        </Button>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Customization Controls */}
        <div className="lg:col-span-2">
          <Tabs defaultValue="theme" className="space-y-6">
            <TabsList className="grid grid-cols-4 w-full">
              <TabsTrigger value="theme" data-testid="tab-theme">
                <Palette className="w-4 h-4 mr-2" />
                Theme
              </TabsTrigger>
              <TabsTrigger value="layout" data-testid="tab-layout">
                <Layout className="w-4 h-4 mr-2" />
                Layout
              </TabsTrigger>
              <TabsTrigger value="social" data-testid="tab-social">
                <Link2 className="w-4 h-4 mr-2" />
                Social
              </TabsTrigger>
              <TabsTrigger value="privacy" data-testid="tab-privacy">
                <Eye className="w-4 h-4 mr-2" />
                Privacy
              </TabsTrigger>
            </TabsList>

            {/* Theme Tab */}
            <TabsContent value="theme" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Profile Theme</CardTitle>
                  <CardDescription>Choose a theme that represents your style.</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-5 gap-4">
                    {themes.map((theme) => (
                      <div
                        key={theme.id}
                        className={`relative p-4 rounded-lg border-2 cursor-pointer transition-all ${
                          selectedTheme === theme.id
                            ? "border-primary"
                            : "border-transparent bg-muted/30 hover:border-muted-foreground/30"
                        }`}
                        onClick={() => setSelectedTheme(theme.id)}
                        data-testid={`theme-${theme.id}`}
                      >
                        <div className={`w-full aspect-square rounded-md ${theme.color} mb-2 border`} />
                        <p className="text-xs font-medium text-center">{theme.label}</p>
                        {selectedTheme === theme.id && (
                          <div className="absolute top-2 right-2 w-5 h-5 rounded-full bg-primary flex items-center justify-center">
                            <Check className="w-3 h-3 text-primary-foreground" />
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Banner Style</CardTitle>
                  <CardDescription>Select a preset banner for your profile header.</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-5 gap-4">
                    {presetBanners.map((banner) => (
                      <div
                        key={banner.id}
                        className={`relative p-2 rounded-lg border-2 cursor-pointer transition-all ${
                          selectedBanner === banner.id
                            ? "border-primary"
                            : "border-transparent hover:border-muted-foreground/30"
                        }`}
                        onClick={() => setSelectedBanner(banner.id)}
                        data-testid={`banner-${banner.id}`}
                      >
                        <div className={`w-full h-12 rounded-md bg-gradient-to-r ${banner.gradient}`} />
                        <p className="text-xs font-medium text-center mt-2">{banner.label}</p>
                        {selectedBanner === banner.id && (
                          <div className="absolute top-1 right-1 w-5 h-5 rounded-full bg-primary flex items-center justify-center">
                            <Check className="w-3 h-3 text-primary-foreground" />
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Layout Tab */}
            <TabsContent value="layout" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Profile Layout</CardTitle>
                  <CardDescription>Choose how your profile content is arranged.</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-4 gap-4">
                    {layouts.map((layout) => (
                      <div
                        key={layout.id}
                        className={`relative p-4 rounded-lg border-2 cursor-pointer transition-all ${
                          selectedLayout === layout.id
                            ? "border-primary"
                            : "border-transparent bg-muted/30 hover:border-muted-foreground/30"
                        }`}
                        onClick={() => setSelectedLayout(layout.id)}
                        data-testid={`layout-${layout.id}`}
                      >
                        <div className="w-full aspect-square rounded-md bg-muted flex items-center justify-center mb-2">
                          <layout.icon className="w-8 h-8 text-muted-foreground" />
                        </div>
                        <p className="text-xs font-medium text-center">{layout.label}</p>
                        {selectedLayout === layout.id && (
                          <div className="absolute top-2 right-2 w-5 h-5 rounded-full bg-primary flex items-center justify-center">
                            <Check className="w-3 h-3 text-primary-foreground" />
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Profile Sections</CardTitle>
                  <CardDescription>Enable or disable sections on your profile.</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {sections.map((section) => (
                      <div
                        key={section.id}
                        className="flex items-center justify-between p-3 rounded-lg bg-muted/30"
                      >
                        <div className="flex items-center gap-3">
                          <GripVertical className="w-4 h-4 text-muted-foreground cursor-grab" />
                          <span className="font-medium text-sm">{section.label}</span>
                        </div>
                        <Switch
                          checked={enabledSections.includes(section.id)}
                          onCheckedChange={() => toggleSection(section.id)}
                          data-testid={`switch-section-${section.id}`}
                        />
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Social Tab */}
            <TabsContent value="social" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Social Links</CardTitle>
                  <CardDescription>Add links to your social media profiles.</CardDescription>
                </CardHeader>
                <CardContent>
                  <Form {...socialLinksForm}>
                    <form
                      onSubmit={socialLinksForm.handleSubmit((data) =>
                        saveSocialLinksMutation.mutate(data)
                      )}
                      className="space-y-4"
                    >
                      <FormField
                        control={socialLinksForm.control}
                        name="linkedin"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="flex items-center gap-2">
                              <SiLinkedin className="w-4 h-4" />
                              LinkedIn
                            </FormLabel>
                            <FormControl>
                              <Input
                                placeholder="https://linkedin.com/in/username"
                                {...field}
                                data-testid="input-linkedin"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={socialLinksForm.control}
                        name="twitter"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="flex items-center gap-2">
                              <Twitter className="w-4 h-4" />
                              Twitter / X
                            </FormLabel>
                            <FormControl>
                              <Input
                                placeholder="https://twitter.com/username"
                                {...field}
                                data-testid="input-twitter"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={socialLinksForm.control}
                        name="github"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="flex items-center gap-2">
                              <SiGithub className="w-4 h-4" />
                              GitHub
                            </FormLabel>
                            <FormControl>
                              <Input
                                placeholder="https://github.com/username"
                                {...field}
                                data-testid="input-github"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={socialLinksForm.control}
                        name="instagram"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="flex items-center gap-2">
                              <SiInstagram className="w-4 h-4" />
                              Instagram
                            </FormLabel>
                            <FormControl>
                              <Input
                                placeholder="https://instagram.com/username"
                                {...field}
                                data-testid="input-instagram"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={socialLinksForm.control}
                        name="websiteUrl"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="flex items-center gap-2">
                              <Globe className="w-4 h-4" />
                              Personal Website
                            </FormLabel>
                            <FormControl>
                              <Input
                                placeholder="https://yourwebsite.com"
                                {...field}
                                data-testid="input-website"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <Button
                        type="submit"
                        disabled={saveSocialLinksMutation.isPending}
                        data-testid="button-save-social"
                      >
                        {saveSocialLinksMutation.isPending ? (
                          <Loader2 className="mr-2 w-4 h-4 animate-spin" />
                        ) : (
                          <Save className="mr-2 w-4 h-4" />
                        )}
                        Save Social Links
                      </Button>
                    </form>
                  </Form>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Privacy Tab */}
            <TabsContent value="privacy" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Privacy Settings</CardTitle>
                  <CardDescription>Control who can see your activity and how you receive notifications.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <Label className="text-base">Activity Visibility</Label>
                      <p className="text-sm text-muted-foreground">
                        Allow others to see your recent activity
                      </p>
                    </div>
                    <Switch
                      checked={privacySettings.activityVisibility}
                      onCheckedChange={(checked) =>
                        setPrivacySettings((p) => ({ ...p, activityVisibility: checked }))
                      }
                      data-testid="switch-activity-visibility"
                    />
                  </div>
                  <Separator />
                  <div className="flex items-center justify-between">
                    <div>
                      <Label className="text-base">Email Notifications</Label>
                      <p className="text-sm text-muted-foreground">
                        Receive email updates about your projects
                      </p>
                    </div>
                    <Switch
                      checked={privacySettings.emailNotifications}
                      onCheckedChange={(checked) =>
                        setPrivacySettings((p) => ({ ...p, emailNotifications: checked }))
                      }
                      data-testid="switch-email-notifications"
                    />
                  </div>
                  <Separator />
                  <div className="flex items-center justify-between">
                    <div>
                      <Label className="text-base">Security Alerts</Label>
                      <p className="text-sm text-muted-foreground">
                        Get notified about security-related events
                      </p>
                    </div>
                    <Switch
                      checked={privacySettings.securityAlerts}
                      onCheckedChange={(checked) =>
                        setPrivacySettings((p) => ({ ...p, securityAlerts: checked }))
                      }
                      data-testid="switch-security-alerts"
                    />
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>

        {/* Preview Panel */}
        <div className="space-y-6">
          <Card className="sticky top-6">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Eye className="w-4 h-4" />
                Preview
              </CardTitle>
              <CardDescription>See how your profile will look.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="rounded-lg border overflow-hidden">
                {/* Banner */}
                <div
                  className={`h-20 bg-gradient-to-r ${
                    presetBanners.find((b) => b.id === selectedBanner)?.gradient ||
                    presetBanners[0].gradient
                  }`}
                />
                {/* Profile Info */}
                <div className="p-4 -mt-8 relative">
                  <Avatar className="w-16 h-16 border-4 border-background">
                    <AvatarImage src={user?.profileImageUrl || undefined} />
                    <AvatarFallback className="text-lg">
                      {user?.firstName?.[0] || user?.email?.[0]?.toUpperCase() || "U"}
                    </AvatarFallback>
                  </Avatar>
                  <div className="mt-2">
                    <p className="font-semibold">
                      {user?.firstName && user?.lastName
                        ? `${user.firstName} ${user.lastName}`
                        : "Your Name"}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {user?.email || "email@example.com"}
                    </p>
                  </div>

                  {/* Enabled Sections */}
                  <div className="mt-4 space-y-2">
                    {sectionsOrder
                      .filter((s) => enabledSections.includes(s))
                      .map((sectionId) => {
                        const section = sections.find((s) => s.id === sectionId);
                        return (
                          <Badge key={sectionId} variant="secondary" className="mr-1">
                            {section?.label}
                          </Badge>
                        );
                      })}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
