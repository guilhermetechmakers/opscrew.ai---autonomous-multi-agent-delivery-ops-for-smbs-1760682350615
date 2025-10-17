import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Search,
  FileText,
  Code,
  TestTube,
  GitBranch,
  Plus,
  Filter,
  Save,
  Download,
} from "lucide-react";

export default function ResearchWorkspace() {
  const documents = [
    {
      id: "1",
      title: "E-commerce Platform Requirements",
      type: "specification",
      status: "draft",
      last_modified: "2024-01-15",
      version: "v1.2",
    },
    {
      id: "2",
      title: "User Stories - Authentication Module",
      type: "user_stories",
      status: "review",
      last_modified: "2024-01-14",
      version: "v2.0",
    },
    {
      id: "3",
      title: "API Integration Test Plan",
      type: "test_plan",
      status: "completed",
      last_modified: "2024-01-13",
      version: "v1.0",
    },
  ];

  const userStories = [
    {
      id: "1",
      title: "User Authentication",
      description: "As a user, I want to be able to log in securely so that I can access my account",
      priority: "high",
      estimate: 8,
      status: "in_progress",
    },
    {
      id: "2",
      title: "Product Search",
      description: "As a user, I want to search for products so that I can find what I'm looking for",
      priority: "medium",
      estimate: 5,
      status: "todo",
    },
    {
      id: "3",
      title: "Shopping Cart",
      description: "As a user, I want to add items to my cart so that I can purchase them later",
      priority: "high",
      estimate: 6,
      status: "todo",
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-green-500";
      case "in_progress":
        return "bg-blue-500";
      case "review":
        return "bg-yellow-500";
      case "draft":
        return "bg-gray-500";
      case "todo":
        return "bg-gray-400";
      default:
        return "bg-gray-500";
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "text-red-500";
      case "medium":
        return "text-yellow-500";
      case "low":
        return "text-green-500";
      default:
        return "text-gray-500";
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Research & Copilot Workspace</h1>
            <p className="text-muted-foreground">
              Draft specs, user stories, and test plans with AI assistance
            </p>
          </div>
          <div className="flex items-center space-x-2">
            <Button variant="outline" size="sm">
              <Filter className="w-4 h-4 mr-2" />
              Filter
            </Button>
            <Button variant="outline" size="sm">
              <Search className="w-4 h-4 mr-2" />
              Search
            </Button>
            <Button size="sm">
              <Plus className="w-4 h-4 mr-2" />
              New Document
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                  <FileText className="w-4 h-4 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm font-medium">Documents</p>
                  <p className="text-2xl font-bold">12</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                  <Code className="w-4 h-4 text-green-600" />
                </div>
                <div>
                  <p className="text-sm font-medium">User Stories</p>
                  <p className="text-2xl font-bold">28</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
                  <TestTube className="w-4 h-4 text-purple-600" />
                </div>
                <div>
                  <p className="text-sm font-medium">Test Plans</p>
                  <p className="text-2xl font-bold">8</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-orange-100 rounded-lg flex items-center justify-center">
                  <GitBranch className="w-4 h-4 text-orange-600" />
                </div>
                <div>
                  <p className="text-sm font-medium">PRs Created</p>
                  <p className="text-2xl font-bold">15</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs defaultValue="documents" className="space-y-6">
          <TabsList>
            <TabsTrigger value="documents">Documents</TabsTrigger>
            <TabsTrigger value="user_stories">User Stories</TabsTrigger>
            <TabsTrigger value="test_plans">Test Plans</TabsTrigger>
            <TabsTrigger value="ai_assistant">AI Assistant</TabsTrigger>
          </TabsList>

          <TabsContent value="documents" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Project Documents</CardTitle>
                <CardDescription>
                  Manage specifications, requirements, and technical documentation
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {documents.map((doc) => (
                    <div key={doc.id} className="flex items-center justify-between p-4 border border-border rounded-lg hover:bg-muted/50 transition-colors">
                      <div className="flex items-center space-x-4">
                        <div className={`w-3 h-3 rounded-full ${getStatusColor(doc.status)}`} />
                        <div>
                          <h4 className="font-medium">{doc.title}</h4>
                          <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                            <span>Type: {doc.type}</span>
                            <span>Version: {doc.version}</span>
                            <span>Modified: {doc.last_modified}</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Badge variant={doc.status === "completed" ? "default" : "outline"}>
                          {doc.status}
                        </Badge>
                        <Button variant="outline" size="sm">
                          <Save className="w-4 h-4 mr-2" />
                          Edit
                        </Button>
                        <Button variant="outline" size="sm">
                          <Download className="w-4 h-4 mr-2" />
                          Export
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="user_stories" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>User Stories</CardTitle>
                <CardDescription>
                  AI-generated user stories with acceptance criteria
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {userStories.map((story) => (
                    <div key={story.id} className="p-4 border border-border rounded-lg hover:bg-muted/50 transition-colors">
                      <div className="flex items-start justify-between mb-3">
                        <h4 className="font-medium">{story.title}</h4>
                        <div className="flex items-center space-x-2">
                          <Badge variant="outline" className={getPriorityColor(story.priority)}>
                            {story.priority}
                          </Badge>
                          <Badge variant={story.status === "completed" ? "default" : "outline"}>
                            {story.status}
                          </Badge>
                        </div>
                      </div>
                      <p className="text-sm text-muted-foreground mb-3">{story.description}</p>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">Estimate: {story.estimate} points</span>
                        <div className="flex items-center space-x-2">
                          <Button variant="outline" size="sm">
                            Edit
                          </Button>
                          <Button variant="outline" size="sm">
                            <GitBranch className="w-4 h-4 mr-2" />
                            Create PR
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="test_plans" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Test Plans</CardTitle>
                <CardDescription>
                  Automated test plan generation based on requirements
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="p-4 border border-border rounded-lg">
                    <h4 className="font-medium mb-2">Authentication Module Test Plan</h4>
                    <p className="text-sm text-muted-foreground mb-3">
                      Comprehensive test plan for user authentication functionality
                    </p>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span>Test Cases: 15</span>
                        <span>Coverage: 95%</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Button variant="outline" size="sm">
                          View Details
                        </Button>
                        <Button variant="outline" size="sm">
                          <GitBranch className="w-4 h-4 mr-2" />
                          Export to Repo
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="ai_assistant" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>AI Research Assistant</CardTitle>
                <CardDescription>
                  Get AI-powered suggestions for your documentation and requirements
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-96 flex items-center justify-center text-muted-foreground">
                  AI Assistant chat interface would be displayed here
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
}