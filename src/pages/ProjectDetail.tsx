import { useParams } from "react-router-dom";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  FolderOpen,
  Calendar,
  Users,
  DollarSign,
  Clock,
  CheckCircle,
  AlertTriangle,
  Settings,
  MessageSquare,
  FileText,
  GitBranch,
  ExternalLink,
} from "lucide-react";

export default function ProjectDetail() {
  const { id } = useParams();
  
  // Mock project data
  const project = {
    id: id || "1",
    name: "E-commerce Platform",
    description: "A modern e-commerce platform with advanced features including payment integration, inventory management, and admin dashboard.",
    status: "active",
    progress: 75,
    start_date: "2024-01-15",
    end_date: "2024-04-15",
    budget: 50000,
    currency: "USD",
    client: {
      name: "TechStart Inc.",
      contact: "John Doe",
      email: "john@techstart.com",
    },
    team: [
      { name: "Sarah Johnson", role: "Project Manager", avatar: "SJ" },
      { name: "Mike Chen", role: "Lead Developer", avatar: "MC" },
      { name: "Emily Rodriguez", role: "UI/UX Designer", avatar: "ER" },
      { name: "David Kim", role: "Backend Developer", avatar: "DK" },
    ],
    milestones: [
      { name: "Project Setup", status: "completed", due_date: "2024-01-20" },
      { name: "UI/UX Design", status: "completed", due_date: "2024-02-10" },
      { name: "Backend Development", status: "in_progress", due_date: "2024-03-01" },
      { name: "Frontend Development", status: "pending", due_date: "2024-03-15" },
      { name: "Testing & QA", status: "pending", due_date: "2024-04-01" },
      { name: "Launch", status: "pending", due_date: "2024-04-15" },
    ],
    repositories: [
      { name: "ecommerce-frontend", url: "https://github.com/company/ecommerce-frontend", branch: "main" },
      { name: "ecommerce-backend", url: "https://github.com/company/ecommerce-backend", branch: "develop" },
    ],
    environments: [
      { name: "Development", url: "https://dev-ecommerce.example.com", status: "healthy" },
      { name: "Staging", url: "https://staging-ecommerce.example.com", status: "healthy" },
      { name: "Production", url: "https://ecommerce.example.com", status: "deploying" },
    ],
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-green-500";
      case "in_progress":
        return "bg-blue-500";
      case "pending":
        return "bg-gray-500";
      default:
        return "bg-gray-500";
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case "completed":
        return "Completed";
      case "in_progress":
        return "In Progress";
      case "pending":
        return "Pending";
      default:
        return status;
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">{project.name}</h1>
            <p className="text-muted-foreground">{project.description}</p>
          </div>
          <div className="flex items-center space-x-2">
            <Button variant="outline" size="sm">
              <Settings className="w-4 h-4 mr-2" />
              Settings
            </Button>
            <Button size="sm">
              <MessageSquare className="w-4 h-4 mr-2" />
              Chat
            </Button>
          </div>
        </div>

        {/* Project Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                  <FolderOpen className="w-4 h-4 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm font-medium">Status</p>
                  <p className="text-2xl font-bold capitalize">{project.status}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                  <CheckCircle className="w-4 h-4 text-green-600" />
                </div>
                <div>
                  <p className="text-sm font-medium">Progress</p>
                  <p className="text-2xl font-bold">{project.progress}%</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
                  <Users className="w-4 h-4 text-purple-600" />
                </div>
                <div>
                  <p className="text-sm font-medium">Team Size</p>
                  <p className="text-2xl font-bold">{project.team.length}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-orange-100 rounded-lg flex items-center justify-center">
                  <DollarSign className="w-4 h-4 text-orange-600" />
                </div>
                <div>
                  <p className="text-sm font-medium">Budget</p>
                  <p className="text-2xl font-bold">${project.budget.toLocaleString()}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList>
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="timeline">Timeline</TabsTrigger>
            <TabsTrigger value="team">Team</TabsTrigger>
            <TabsTrigger value="repositories">Repositories</TabsTrigger>
            <TabsTrigger value="environments">Environments</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Project Details */}
              <Card>
                <CardHeader>
                  <CardTitle>Project Details</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Start Date</p>
                      <p className="text-sm">{new Date(project.start_date).toLocaleDateString()}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">End Date</p>
                      <p className="text-sm">{new Date(project.end_date).toLocaleDateString()}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Client</p>
                      <p className="text-sm">{project.client.name}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Contact</p>
                      <p className="text-sm">{project.client.contact}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Progress */}
              <Card>
                <CardHeader>
                  <CardTitle>Project Progress</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium">Overall Progress</span>
                        <span className="text-sm font-bold">{project.progress}%</span>
                      </div>
                      <Progress value={project.progress} className="h-2" />
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span>Completed Milestones</span>
                        <span className="font-medium">
                          {project.milestones.filter(m => m.status === "completed").length} / {project.milestones.length}
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span>Days Remaining</span>
                        <span className="font-medium">
                          {Math.ceil((new Date(project.end_date).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24))} days
                        </span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="timeline" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Project Milestones</CardTitle>
                <CardDescription>Track your project progress through key milestones</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {project.milestones.map((milestone, index) => (
                    <div key={milestone.name} className="flex items-center space-x-4">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                        milestone.status === "completed" 
                          ? "bg-green-500 text-white" 
                          : milestone.status === "in_progress"
                          ? "bg-blue-500 text-white"
                          : "bg-gray-200 text-gray-600"
                      }`}>
                        {milestone.status === "completed" ? (
                          <CheckCircle className="w-4 h-4" />
                        ) : (
                          index + 1
                        )}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <h4 className="font-medium">{milestone.name}</h4>
                          <Badge variant={milestone.status === "completed" ? "default" : "outline"}>
                            {getStatusText(milestone.status)}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">
                          Due: {new Date(milestone.due_date).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="team" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Team Members</CardTitle>
                <CardDescription>Your project team and their roles</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {project.team.map((member) => (
                    <div key={member.name} className="flex items-center space-x-3 p-4 border border-border rounded-lg">
                      <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-semibold">
                        {member.avatar}
                      </div>
                      <div>
                        <h4 className="font-medium">{member.name}</h4>
                        <p className="text-sm text-muted-foreground">{member.role}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="repositories" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Repositories</CardTitle>
                <CardDescription>Project repositories and their status</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {project.repositories.map((repo) => (
                    <div key={repo.name} className="flex items-center justify-between p-4 border border-border rounded-lg">
                      <div className="flex items-center space-x-3">
                        <GitBranch className="w-5 h-5 text-muted-foreground" />
                        <div>
                          <h4 className="font-medium">{repo.name}</h4>
                          <p className="text-sm text-muted-foreground">Branch: {repo.branch}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Button variant="outline" size="sm">
                          <ExternalLink className="w-4 h-4 mr-2" />
                          View
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="environments" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Environments</CardTitle>
                <CardDescription>Project environments and their health status</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {project.environments.map((env) => (
                    <div key={env.name} className="flex items-center justify-between p-4 border border-border rounded-lg">
                      <div className="flex items-center space-x-3">
                        <div className={`w-3 h-3 rounded-full ${
                          env.status === "healthy" ? "bg-green-500" : 
                          env.status === "deploying" ? "bg-yellow-500" : "bg-red-500"
                        }`} />
                        <div>
                          <h4 className="font-medium capitalize">{env.name}</h4>
                          <p className="text-sm text-muted-foreground">{env.url}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Badge variant={env.status === "healthy" ? "default" : "outline"}>
                          {env.status}
                        </Badge>
                        <Button variant="outline" size="sm">
                          <ExternalLink className="w-4 h-4 mr-2" />
                          Visit
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
}