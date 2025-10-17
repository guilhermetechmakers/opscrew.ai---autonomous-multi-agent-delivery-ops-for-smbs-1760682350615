import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  MessageSquare,
  Video,
  Calendar,
  FileText,
  Users,
  Clock,
  CheckCircle,
  AlertTriangle,
  Plus,
  Filter,
  Search,
} from "lucide-react";

export default function CommsHub() {
  const meetings = [
    {
      id: "1",
      title: "Sprint Planning Meeting",
      date: "2024-01-15",
      time: "10:00 AM",
      duration: "2h",
      attendees: 5,
      status: "completed",
      summary: "Discussed Q1 roadmap and sprint goals",
    },
    {
      id: "2",
      title: "Client Review",
      date: "2024-01-16",
      time: "2:00 PM",
      duration: "1h",
      attendees: 3,
      status: "scheduled",
      summary: null,
    },
    {
      id: "3",
      title: "Technical Architecture Review",
      date: "2024-01-14",
      time: "3:00 PM",
      duration: "1.5h",
      attendees: 4,
      status: "completed",
      summary: "Finalized microservices architecture",
    },
  ];

  const actionItems = [
    {
      id: "1",
      description: "Update project timeline based on client feedback",
      assignee: "Sarah Johnson",
      due_date: "2024-01-20",
      status: "open",
      meeting: "Client Review",
    },
    {
      id: "2",
      description: "Prepare technical documentation for architecture review",
      assignee: "Mike Chen",
      due_date: "2024-01-18",
      status: "completed",
      meeting: "Technical Architecture Review",
    },
    {
      id: "3",
      description: "Schedule follow-up meeting with stakeholders",
      assignee: "Emily Rodriguez",
      due_date: "2024-01-22",
      status: "in_progress",
      meeting: "Sprint Planning Meeting",
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-green-500";
      case "scheduled":
        return "bg-blue-500";
      case "in_progress":
        return "bg-yellow-500";
      case "open":
        return "bg-gray-500";
      default:
        return "bg-gray-500";
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Meetings & Comms Hub</h1>
            <p className="text-muted-foreground">
              Manage meetings, summaries, and follow-up actions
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
              Schedule Meeting
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Video className="w-4 h-4 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm font-medium">Total Meetings</p>
                  <p className="text-2xl font-bold">12</p>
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
                  <p className="text-sm font-medium">Completed</p>
                  <p className="text-2xl font-bold">8</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-yellow-100 rounded-lg flex items-center justify-center">
                  <Clock className="w-4 h-4 text-yellow-600" />
                </div>
                <div>
                  <p className="text-sm font-medium">Scheduled</p>
                  <p className="text-2xl font-bold">4</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
                  <FileText className="w-4 h-4 text-purple-600" />
                </div>
                <div>
                  <p className="text-sm font-medium">Action Items</p>
                  <p className="text-2xl font-bold">15</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs defaultValue="meetings" className="space-y-6">
          <TabsList>
            <TabsTrigger value="meetings">Meetings</TabsTrigger>
            <TabsTrigger value="summaries">Summaries</TabsTrigger>
            <TabsTrigger value="actions">Action Items</TabsTrigger>
            <TabsTrigger value="calendar">Calendar</TabsTrigger>
          </TabsList>

          <TabsContent value="meetings" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Recent Meetings</CardTitle>
                <CardDescription>
                  View and manage your meetings and recordings
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {meetings.map((meeting) => (
                    <div key={meeting.id} className="flex items-center justify-between p-4 border border-border rounded-lg hover:bg-muted/50 transition-colors">
                      <div className="flex items-center space-x-4">
                        <div className={`w-3 h-3 rounded-full ${getStatusColor(meeting.status)}`} />
                        <div>
                          <h4 className="font-medium">{meeting.title}</h4>
                          <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                            <span>{meeting.date} at {meeting.time}</span>
                            <span>Duration: {meeting.duration}</span>
                            <span>{meeting.attendees} attendees</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Badge variant={meeting.status === "completed" ? "default" : "outline"}>
                          {meeting.status}
                        </Badge>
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

          <TabsContent value="summaries" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Meeting Summaries</CardTitle>
                <CardDescription>
                  AI-generated summaries and key insights from meetings
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {meetings
                    .filter(meeting => meeting.summary)
                    .map((meeting) => (
                      <div key={meeting.id} className="p-4 border border-border rounded-lg">
                        <div className="flex items-center justify-between mb-3">
                          <h4 className="font-medium">{meeting.title}</h4>
                          <Badge variant="outline">AI Generated</Badge>
                        </div>
                        <p className="text-sm text-muted-foreground mb-3">{meeting.summary}</p>
                        <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                          <span>{meeting.date}</span>
                          <span>{meeting.duration}</span>
                          <span>{meeting.attendees} attendees</span>
                        </div>
                      </div>
                    ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="actions" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Action Items</CardTitle>
                <CardDescription>
                  Track and manage action items from meetings
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {actionItems.map((item) => (
                    <div key={item.id} className="flex items-center justify-between p-4 border border-border rounded-lg hover:bg-muted/50 transition-colors">
                      <div className="flex items-center space-x-4">
                        <div className={`w-3 h-3 rounded-full ${getStatusColor(item.status)}`} />
                        <div>
                          <h4 className="font-medium">{item.description}</h4>
                          <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                            <span>Assigned to: {item.assignee}</span>
                            <span>Due: {item.due_date}</span>
                            <span>From: {item.meeting}</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Badge variant={item.status === "completed" ? "default" : "outline"}>
                          {item.status}
                        </Badge>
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

          <TabsContent value="calendar" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Calendar View</CardTitle>
                <CardDescription>
                  View your meetings in calendar format
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-96 flex items-center justify-center text-muted-foreground">
                  Calendar component would be displayed here
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
}