import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  HelpCircle,
  MessageSquare,
  Book,
  FileQuestion,
  Search,
  ExternalLink,
  Mail,
  Clock,
} from "lucide-react";

const helpTopics = [
  {
    icon: Book,
    title: "Getting Started",
    description: "Learn the basics of using WebForge",
    articles: 12,
  },
  {
    icon: FileQuestion,
    title: "Billing & Plans",
    description: "Payment, subscriptions, and upgrades",
    articles: 8,
  },
  {
    icon: MessageSquare,
    title: "AI Planner",
    description: "Using AI to plan your projects",
    articles: 15,
  },
  {
    icon: HelpCircle,
    title: "Troubleshooting",
    description: "Common issues and solutions",
    articles: 20,
  },
];

const popularArticles = [
  "How to create your first website",
  "Understanding the AI architecture planner",
  "Managing multiple websites",
  "Connecting a custom domain",
  "Understanding billing and usage",
];

export default function SupportPage() {
  return (
    <div className="space-y-8">
      <div className="text-center max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold tracking-tight">Support Center</h1>
        <p className="text-muted-foreground mt-2">
          Find answers to common questions or get in touch with our support team.
        </p>
        <div className="relative mt-6">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input
            placeholder="Search for help..."
            className="pl-12 h-12 text-base"
            data-testid="input-search-support"
          />
        </div>
      </div>

      {/* Help Topics */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {helpTopics.map((topic) => (
          <Card key={topic.title} className="hover-elevate cursor-pointer transition-all">
            <CardContent className="p-6">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <topic.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-semibold mb-1">{topic.title}</h3>
              <p className="text-sm text-muted-foreground mb-3">{topic.description}</p>
              <Badge variant="secondary">{topic.articles} articles</Badge>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Popular Articles */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Book className="w-5 h-5 text-primary" />
              Popular Articles
            </CardTitle>
            <CardDescription>
              Most frequently viewed help articles.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3">
              {popularArticles.map((article, index) => (
                <li key={index}>
                  <a
                    href="#"
                    className="flex items-center justify-between p-3 rounded-lg hover:bg-muted/50 transition-colors group"
                    data-testid={`link-article-${index}`}
                  >
                    <span className="text-sm font-medium">{article}</span>
                    <ExternalLink className="w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                  </a>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        {/* Contact Support */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-primary" />
              Contact Support
            </CardTitle>
            <CardDescription>
              Can't find what you're looking for? Reach out to our team.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="p-4 rounded-lg bg-muted/50 border">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Mail className="w-5 h-5 text-primary" />
                </div>
                <div className="flex-1">
                  <p className="font-medium">Email Support</p>
                  <p className="text-sm text-muted-foreground mt-1">
                    Send us an email and we'll get back to you within 24 hours.
                  </p>
                  <Button variant="outline" size="sm" className="mt-3" data-testid="button-email-support">
                    <Mail className="mr-2 w-4 h-4" />
                    support@webforge.com
                  </Button>
                </div>
              </div>
            </div>

            <div className="p-4 rounded-lg bg-muted/50 border">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <MessageSquare className="w-5 h-5 text-primary" />
                </div>
                <div className="flex-1">
                  <p className="font-medium">Live Chat</p>
                  <p className="text-sm text-muted-foreground mt-1">
                    Chat with our support team in real-time.
                  </p>
                  <div className="flex items-center gap-2 mt-3">
                    <Badge variant="secondary" className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      Mon-Fri, 9AM-6PM EST
                    </Badge>
                  </div>
                  <Button size="sm" className="mt-3" data-testid="button-start-chat">
                    <MessageSquare className="mr-2 w-4 h-4" />
                    Start Chat
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
