import { useParams } from "react-router-dom";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Calendar,
  Users,
  Clock,
  CheckCircle,
  AlertTriangle,
  Plus,
  Filter,
  Search,
  BarChart3,
} from "lucide-react";

export default function SprintPlanner() {
  const { id } = useParams();

  const sprints = [
    {
      id: "1",
      name: "Sprint 1 - Foundation",
      status: "completed",
      start_date: "2024-01-15",
      end_date: "2024-01-29",
      velocity: 23,
      capacity: 25,
      tasks: 12,
      completed_tasks: 12,
    },
    {
      id: "2",
      name: "Sprint 2 - Core Features",
      status: "active",
      start_date: "2024-01-30",
      end_date: "2024-02-13",
      velocity: 20,
      capacity: 25,
      tasks: 15,
      completed_tasks: 8,
    },
    {
      id: "3",
      name: "Sprint 3 - Integration",
      status: "planning",
      start_date: "2024-02-14",
      end_date: "2024-02-28",
      velocity: 0,
      capacity: 25,
      tasks: 18,
      completed_tasks: 0,
    },
  ];

  const tasks = [
    {
      id: "1",
      title: "Implement user authentication",
      status: "completed",
      priority: "high",
      assignee: "Mike Chen",
      estimate: 8,
      actual: 7,
      sprint: "Sprint 1",
    },
    {
      id: "2",
      title: "Design product catalog UI",
      status: "in_progress",
      priority: "medium",
      assignee: "Emily Rodriguez",
      estimate: 5,
      actual: 3,
      sprint: "Sprint 2",
    },
    {
      id: "3",
      title: "Setup payment integration",
      status: "todo",
      priority: "high",
      assignee: "David Kim",
      estimate: 12,
      actual: 0,
      sprint: "Sprint 2",
    },
    {
      id: "4",
      title: "Implement shopping cart",
      status: "todo",
      priority: "medium",
      assignee: "Sarah Johnson",
      estimate: 6,
      actual: 0,
      sprint: "Sprint 2",
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-green-500";
      case "active":
        return "bg-blue-500";
      case "planning":
        return "bg-yellow-500";
      case "in_progress":
        return "bg-blue-500";
      case "todo":
        return "bg-gray-500";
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
            <h1 className="text-3xl font-bold">Sprint & Task Planner</h1>
            <p className="text-muted-foreground">
              Manage sprints, tasks, and team capacity with AI assistance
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
              New Sprint
            </Button>
          </div>
        </div>

        {/* Sprint Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {sprints.map((sprint) => (
            <Card key={sprint.id}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">{sprint.name}</CardTitle>
                  <Badge variant={sprint.status === "completed" ? "default" : "outline"}>
                    {sprint.status}
                  </Badge>
                </div>
                <CardDescription>
                  {new Date(sprint.start_date).toLocaleDateString()} - {new Date(sprint.end_date).toLocaleDateString()}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span>Progress</span>
                    <span>{sprint.completed_tasks}/{sprint.tasks} tasks</span>
                  </div>
                  <Progress value={(sprint.completed_tasks / sprint.tasks) * 100} className="h-2" />
                </div>
                
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-muted-foreground">Velocity</p>
                    <p className="font-medium">{sprint.velocity} pts</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Capacity</p>
                    <p className="font-medium">{sprint.capacity} pts</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Main Content */}
        <Tabs defaultValue="tasks" className="space-y-6">
          <TabsList>
            <TabsTrigger value="tasks">Tasks</TabsTrigger>
            <TabsTrigger value="kanban">Kanban Board</TabsTrigger>
            <TabsTrigger value="reports">Reports</TabsTrigger>
            <TabsTrigger value="capacity">Capacity</TabsTrigger>
          </TabsList>

          <TabsContent value="tasks" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Task Management</CardTitle>
                <CardDescription>
                  Manage and track all project tasks
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {tasks.map((task) => (
                    <div key={task.id} className="flex items-center justify-between p-4 border border-border rounded-lg hover:bg-muted/50 transition-colors">
                      <div className="flex items-center space-x-4">
                        <div className={`w-3 h-3 rounded-full ${getStatusColor(task.status)}`} />
                        <div>
                          <h4 className="font-medium">{task.title}</h4>
                          <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                            <span>Assigned to: {task.assignee}</span>
                            <span>Sprint: {task.sprint}</span>
                            <span className={getPriorityColor(task.priority)}>
                              Priority: {task.priority}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-4">
                        <div className="text-right">
                          <div className="text-sm font-medium">
                            {task.actual}h / {task.estimate}h
                          </div>
                          <div className="text-xs text-muted-foreground">Time</div>
                        </div>
                        <Badge variant={task.status === "completed" ? "default" : "outline"}>
                          {task.status}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="kanban" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {["Backlog", "To Do", "In Progress", "Done"].map((column) => (
                <Card key={column}>
                  <CardHeader>
                    <CardTitle className="text-lg">{column}</CardTitle>
                    <CardDescription>
                      {tasks.filter(task => {
                        switch (column) {
                          case "Backlog":
                            return task.status === "todo";
                          case "To Do":
                            return task.status === "todo";
                          case "In Progress":
                            return task.status === "in_progress";
                          case "Done":
                            return task.status === "completed";
                          default:
                            return false;
                        }
                      }).length} tasks
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {tasks
                        .filter(task => {
                          switch (column) {
                            case "Backlog":
                            case "To Do":
                              return task.status === "todo";
                            case "In Progress":
                              return task.status === "in_progress";
                            case "Done":
                              return task.status === "completed";
                            default:
                              return false;
                          }
                        })
                        .map((task) => (
                          <div key={task.id} className="p-3 border border-border rounded-lg bg-card">
                            <h4 className="font-medium text-sm">{task.title}</h4>
                            <div className="flex items-center justify-between mt-2">
                              <span className="text-xs text-muted-foreground">{task.assignee}</span>
                              <Badge variant="outline" className="text-xs">
                                {task.estimate}h
                              </Badge>
                            </div>
                          </div>
                        ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="reports" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <BarChart3 className="w-5 h-5" />
                    <span>Velocity Chart</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-64 flex items-center justify-center text-muted-foreground">
                    Velocity chart would be displayed here
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Calendar className="w-5 h-5" />
                    <span>Burndown Chart</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-64 flex items-center justify-center text-muted-foreground">
                    Burndown chart would be displayed here
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="capacity" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Team Capacity Planning</CardTitle>
                <CardDescription>
                  Plan and manage team capacity across sprints
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="text-center p-4 border border-border rounded-lg">
                      <div className="text-2xl font-bold text-blue-500">25</div>
                      <div className="text-sm text-muted-foreground">Total Capacity</div>
                    </div>
                    <div className="text-center p-4 border border-border rounded-lg">
                      <div className="text-2xl font-bold text-green-500">20</div>
                      <div className="text-sm text-muted-foreground">Allocated</div>
                    </div>
                    <div className="text-center p-4 border border-border rounded-lg">
                      <div className="text-2xl font-bold text-yellow-500">5</div>
                      <div className="text-sm text-muted-foreground">Available</div>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <h4 className="font-medium">Team Members</h4>
                    <div className="space-y-2">
                      {["Sarah Johnson", "Mike Chen", "Emily Rodriguez", "David Kim"].map((member) => (
                        <div key={member} className="flex items-center justify-between p-3 border border-border rounded-lg">
                          <span className="text-sm">{member}</span>
                          <div className="flex items-center space-x-2">
                            <span className="text-sm text-muted-foreground">Capacity: 6h/day</span>
                            <Badge variant="outline">Available</Badge>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
}