import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Headphones,
  Clock,
  AlertTriangle,
  CheckCircle,
  Plus,
  Filter,
  Search,
  MessageSquare,
  User,
  Calendar,
} from "lucide-react";

export default function SupportQueue() {
  const tickets = [
    {
      id: "1",
      title: "Login issue on mobile app",
      status: "open",
      priority: "high",
      category: "technical",
      assignee: "Sarah Johnson",
      reporter: "John Doe",
      created_at: "2024-01-15 10:30:00",
      updated_at: "2024-01-15 14:20:00",
      sla_deadline: "2024-01-16 10:30:00",
    },
    {
      id: "2",
      title: "Payment processing error",
      status: "in_progress",
      priority: "critical",
      category: "technical",
      assignee: "Mike Chen",
      reporter: "Jane Smith",
      created_at: "2024-01-15 09:15:00",
      updated_at: "2024-01-15 11:45:00",
      sla_deadline: "2024-01-15 15:15:00",
    },
    {
      id: "3",
      title: "Feature request: Dark mode",
      status: "waiting_for_customer",
      priority: "low",
      category: "feature_request",
      assignee: "Emily Rodriguez",
      reporter: "Bob Wilson",
      created_at: "2024-01-14 16:20:00",
      updated_at: "2024-01-15 08:30:00",
      sla_deadline: "2024-01-17 16:20:00",
    },
    {
      id: "4",
      title: "Billing inquiry",
      status: "resolved",
      priority: "medium",
      category: "billing",
      assignee: "David Kim",
      reporter: "Alice Brown",
      created_at: "2024-01-13 14:10:00",
      updated_at: "2024-01-14 09:20:00",
      sla_deadline: "2024-01-16 14:10:00",
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "open":
        return "bg-red-500";
      case "in_progress":
        return "bg-blue-500";
      case "waiting_for_customer":
        return "bg-yellow-500";
      case "resolved":
        return "bg-green-500";
      case "closed":
        return "bg-gray-500";
      default:
        return "bg-gray-500";
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "critical":
        return "text-red-600";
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

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "technical":
        return "bg-blue-100 text-blue-800";
      case "billing":
        return "bg-green-100 text-green-800";
      case "feature_request":
        return "bg-purple-100 text-purple-800";
      case "bug_report":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getSlaStatus = (deadline: string) => {
    const now = new Date();
    const deadlineDate = new Date(deadline);
    const hoursUntilDeadline = (deadlineDate.getTime() - now.getTime()) / (1000 * 60 * 60);
    
    if (hoursUntilDeadline < 0) {
      return { status: "breached", color: "text-red-500", text: "SLA Breached" };
    } else if (hoursUntilDeadline < 2) {
      return { status: "urgent", color: "text-orange-500", text: "Urgent" };
    } else if (hoursUntilDeadline < 24) {
      return { status: "warning", color: "text-yellow-500", text: "Due Soon" };
    } else {
      return { status: "good", color: "text-green-500", text: "On Track" };
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Support & SLA Queue</h1>
            <p className="text-muted-foreground">
              Manage support tickets with AI assistance and SLA enforcement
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
              New Ticket
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center">
                  <AlertTriangle className="w-4 h-4 text-red-600" />
                </div>
                <div>
                  <p className="text-sm font-medium">Open Tickets</p>
                  <p className="text-2xl font-bold">12</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Clock className="w-4 h-4 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm font-medium">In Progress</p>
                  <p className="text-2xl font-bold">8</p>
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
                  <p className="text-sm font-medium">Resolved</p>
                  <p className="text-2xl font-bold">45</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-orange-100 rounded-lg flex items-center justify-center">
                  <AlertTriangle className="w-4 h-4 text-orange-600" />
                </div>
                <div>
                  <p className="text-sm font-medium">SLA Breaches</p>
                  <p className="text-2xl font-bold">2</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs defaultValue="queue" className="space-y-6">
          <TabsList>
            <TabsTrigger value="queue">Ticket Queue</TabsTrigger>
            <TabsTrigger value="sla">SLA Dashboard</TabsTrigger>
            <TabsTrigger value="ai_assistant">AI Assistant</TabsTrigger>
            <TabsTrigger value="reports">Reports</TabsTrigger>
          </TabsList>

          <TabsContent value="queue" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Support Tickets</CardTitle>
                <CardDescription>
                  Manage and track all support requests
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {tickets.map((ticket) => {
                    const slaStatus = getSlaStatus(ticket.sla_deadline);
                    return (
                      <div key={ticket.id} className="flex items-center justify-between p-4 border border-border rounded-lg hover:bg-muted/50 transition-colors">
                        <div className="flex items-center space-x-4">
                          <div className={`w-3 h-3 rounded-full ${getStatusColor(ticket.status)}`} />
                          <div>
                            <h4 className="font-medium">{ticket.title}</h4>
                            <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                              <span>#{ticket.id}</span>
                              <span>Reporter: {ticket.reporter}</span>
                              <span>Assignee: {ticket.assignee}</span>
                              <span>Created: {ticket.created_at}</span>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Badge className={getCategoryColor(ticket.category)}>
                            {ticket.category}
                          </Badge>
                          <Badge variant="outline" className={getPriorityColor(ticket.priority)}>
                            {ticket.priority}
                          </Badge>
                          <Badge variant={ticket.status === "resolved" ? "default" : "outline"}>
                            {ticket.status}
                          </Badge>
                          <span className={`text-sm ${slaStatus.color}`}>
                            {slaStatus.text}
                          </span>
                          <Button variant="outline" size="sm">
                            <MessageSquare className="w-4 h-4 mr-2" />
                            View
                          </Button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="sla" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>SLA Performance</CardTitle>
                  <CardDescription>
                    Track SLA compliance and response times
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Overall SLA Compliance</span>
                      <span className="text-sm font-bold text-green-500">94%</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Average Response Time</span>
                      <span className="text-sm font-bold">2.3 hours</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Average Resolution Time</span>
                      <span className="text-sm font-bold">18.5 hours</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Tickets Breached</span>
                      <span className="text-sm font-bold text-red-500">2</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Priority Distribution</CardTitle>
                  <CardDescription>
                    Breakdown of tickets by priority level
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Critical</span>
                      <span className="text-sm font-bold text-red-500">1</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">High</span>
                      <span className="text-sm font-bold text-orange-500">3</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Medium</span>
                      <span className="text-sm font-bold text-yellow-500">5</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Low</span>
                      <span className="text-sm font-bold text-green-500">3</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="ai_assistant" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>AI Triage Assistant</CardTitle>
                <CardDescription>
                  Get AI-powered suggestions for ticket categorization and responses
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-96 flex items-center justify-center text-muted-foreground">
                  AI Assistant interface would be displayed here
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="reports" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Ticket Trends</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-64 flex items-center justify-center text-muted-foreground">
                    Ticket trends chart would be displayed here
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Response Time Analysis</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-64 flex items-center justify-center text-muted-foreground">
                    Response time analysis chart would be displayed here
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