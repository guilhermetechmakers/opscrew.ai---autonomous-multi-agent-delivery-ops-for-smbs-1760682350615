import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Archive,
  FileText,
  Video,
  Download,
  Search,
  Plus,
  Filter,
  CheckCircle,
  Clock,
  AlertTriangle,
} from "lucide-react";

export default function HandoverKB() {
  const handoverItems = [
    {
      id: "1",
      title: "E-commerce Platform - Phase 1",
      status: "completed",
      client: "TechStart Inc.",
      due_date: "2024-01-15",
      documents: 12,
      videos: 3,
    },
    {
      id: "2",
      title: "Mobile App - Core Features",
      status: "in_progress",
      client: "Digital Solutions",
      due_date: "2024-01-20",
      documents: 8,
      videos: 2,
    },
    {
      id: "3",
      title: "Data Analytics Dashboard",
      status: "pending",
      client: "Analytics Corp",
      due_date: "2024-01-25",
      documents: 5,
      videos: 1,
    },
  ];

  const knowledgeBase = [
    {
      id: "1",
      title: "API Documentation",
      category: "Technical",
      last_updated: "2024-01-15",
      views: 45,
      status: "published",
    },
    {
      id: "2",
      title: "User Guide - Admin Panel",
      category: "User Manual",
      last_updated: "2024-01-14",
      views: 23,
      status: "published",
    },
    {
      id: "3",
      title: "Deployment Guide",
      category: "Technical",
      last_updated: "2024-01-13",
      views: 67,
      status: "draft",
    },
    {
      id: "4",
      title: "Troubleshooting FAQ",
      category: "Support",
      last_updated: "2024-01-12",
      views: 89,
      status: "published",
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-green-500";
      case "in_progress":
        return "bg-blue-500";
      case "pending":
        return "bg-gray-500";
      case "published":
        return "bg-green-500";
      case "draft":
        return "bg-yellow-500";
      default:
        return "bg-gray-500";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
      case "published":
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      case "in_progress":
        return <Clock className="w-5 h-5 text-blue-500" />;
      case "pending":
        return <Clock className="w-5 h-5 text-gray-400" />;
      case "draft":
        return <AlertTriangle className="w-5 h-5 text-yellow-500" />;
      default:
        return <Clock className="w-5 h-5 text-gray-400" />;
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Handover & Knowledge Base</h1>
            <p className="text-muted-foreground">
              Assemble handover packages and maintain client knowledge base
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
              New Handover
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center space-x-2">
                  <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                    <Archive className="w-4 h-4 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm font-medium">Handovers</p>
                  <p className="text-2xl font-bold">8</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                  <FileText className="w-4 h-4 text-green-600" />
                </div>
                <div>
                  <p className="text-sm font-medium">Documents</p>
                  <p className="text-2xl font-bold">45</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
                  <Video className="w-4 h-4 text-purple-600" />
                </div>
                <div>
                  <p className="text-sm font-medium">Videos</p>
                  <p className="text-2xl font-bold">12</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-orange-100 rounded-lg flex items-center justify-center">
                  <Download className="w-4 h-4 text-orange-600" />
                </div>
                <div>
                  <p className="text-sm font-medium">Downloads</p>
                  <p className="text-2xl font-bold">234</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs defaultValue="handovers" className="space-y-6">
          <TabsList>
            <TabsTrigger value="handovers">Handovers</TabsTrigger>
            <TabsTrigger value="knowledge_base">Knowledge Base</TabsTrigger>
            <TabsTrigger value="templates">Templates</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
          </TabsList>

          <TabsContent value="handovers" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Handover Packages</CardTitle>
                <CardDescription>
                  Manage project handover packages and client deliverables
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {handoverItems.map((item) => (
                    <div key={item.id} className="flex items-center justify-between p-4 border border-border rounded-lg hover:bg-muted/50 transition-colors">
                      <div className="flex items-center space-x-4">
                        {getStatusIcon(item.status)}
                        <div>
                          <h4 className="font-medium">{item.title}</h4>
                          <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                            <span>Client: {item.client}</span>
                            <span>Due: {item.due_date}</span>
                            <span>{item.documents} documents</span>
                            <span>{item.videos} videos</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Badge variant={item.status === "completed" ? "default" : "outline"}>
                          {item.status}
                        </Badge>
                        <Button variant="outline" size="sm">
                          <Download className="w-4 h-4 mr-2" />
                          Export
                        </Button>
                        <Button variant="outline" size="sm">
                          View
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="knowledge_base" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Knowledge Base</CardTitle>
                <CardDescription>
                  Client-accessible documentation and resources
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {knowledgeBase.map((item) => (
                    <div key={item.id} className="flex items-center justify-between p-4 border border-border rounded-lg hover:bg-muted/50 transition-colors">
                      <div className="flex items-center space-x-4">
                        {getStatusIcon(item.status)}
                        <div>
                          <h4 className="font-medium">{item.title}</h4>
                          <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                            <span>Category: {item.category}</span>
                            <span>Updated: {item.last_updated}</span>
                            <span>{item.views} views</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Badge variant={item.status === "published" ? "default" : "outline"}>
                          {item.status}
                        </Badge>
                        <Button variant="outline" size="sm">
                          Edit
                        </Button>
                        <Button variant="outline" size="sm">
                          <Download className="w-4 h-4 mr-2" />
                          Download
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="templates" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Handover Templates</CardTitle>
                <CardDescription>
                  Pre-built templates for different types of handovers
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  <div className="p-4 border border-border rounded-lg hover:bg-muted/50 transition-colors">
                    <h4 className="font-medium mb-2">Web Application</h4>
                    <p className="text-sm text-muted-foreground mb-3">
                      Complete handover package for web applications
                    </p>
                    <Button variant="outline" size="sm" className="w-full">
                      Use Template
                    </Button>
                  </div>
                  <div className="p-4 border border-border rounded-lg hover:bg-muted/50 transition-colors">
                    <h4 className="font-medium mb-2">Mobile App</h4>
                    <p className="text-sm text-muted-foreground mb-3">
                      Handover package for mobile applications
                    </p>
                    <Button variant="outline" size="sm" className="w-full">
                      Use Template
                    </Button>
                  </div>
                  <div className="p-4 border border-border rounded-lg hover:bg-muted/50 transition-colors">
                    <h4 className="font-medium mb-2">API Service</h4>
                    <p className="text-sm text-muted-foreground mb-3">
                      Documentation and guides for API services
                    </p>
                    <Button variant="outline" size="sm" className="w-full">
                      Use Template
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="analytics" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Document Views</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-64 flex items-center justify-center text-muted-foreground">
                    Document views chart would be displayed here
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Download Statistics</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-64 flex items-center justify-center text-muted-foreground">
                    Download statistics chart would be displayed here
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
}