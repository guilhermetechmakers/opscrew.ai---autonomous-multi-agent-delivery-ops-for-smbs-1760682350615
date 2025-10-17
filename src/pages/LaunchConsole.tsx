import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Checkbox } from "@/components/ui/checkbox";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Rocket,
  CheckCircle,
  AlertTriangle,
  Clock,
  Play,
  Pause,
  RotateCcw,
  Eye,
  FileText,
  Shield,
  Zap,
} from "lucide-react";

export default function LaunchConsole() {
  const checklistItems = [
    { id: "1", name: "Code Review Complete", status: "completed", category: "Code Quality" },
    { id: "2", name: "Unit Tests Pass", status: "completed", category: "Testing" },
    { id: "3", name: "Integration Tests Pass", status: "completed", category: "Testing" },
    { id: "4", name: "Security Scan Complete", status: "in_progress", category: "Security" },
    { id: "5", name: "Performance Tests Pass", status: "pending", category: "Performance" },
    { id: "6", name: "Database Migration Ready", status: "pending", category: "Infrastructure" },
    { id: "7", name: "Environment Variables Set", status: "completed", category: "Infrastructure" },
    { id: "8", name: "Monitoring Configured", status: "pending", category: "Monitoring" },
  ];

  const deployments = [
    {
      id: "1",
      environment: "Staging",
      version: "v1.2.3",
      status: "success",
      deployed_at: "2024-01-15 14:30:00",
      duration: "5m 23s",
      commit: "abc123f",
    },
    {
      id: "2",
      environment: "Production",
      version: "v1.2.2",
      status: "success",
      deployed_at: "2024-01-14 09:15:00",
      duration: "8m 45s",
      commit: "def456g",
    },
    {
      id: "3",
      environment: "Staging",
      version: "v1.2.1",
      status: "failed",
      deployed_at: "2024-01-13 16:20:00",
      duration: "2m 10s",
      commit: "ghi789h",
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-green-500";
      case "success":
        return "bg-green-500";
      case "in_progress":
        return "bg-blue-500";
      case "pending":
        return "bg-gray-500";
      case "failed":
        return "bg-red-500";
      default:
        return "bg-gray-500";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
      case "success":
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      case "in_progress":
        return <Clock className="w-5 h-5 text-blue-500 animate-spin" />;
      case "pending":
        return <Clock className="w-5 h-5 text-gray-400" />;
      case "failed":
        return <AlertTriangle className="w-5 h-5 text-red-500" />;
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
            <h1 className="text-3xl font-bold">Launch Console</h1>
            <p className="text-muted-foreground">
              Run QA checklists, orchestrate deploys, and publish release notes
            </p>
          </div>
          <div className="flex items-center space-x-2">
            <Button variant="outline" size="sm">
              <Eye className="w-4 h-4 mr-2" />
              Preview
            </Button>
            <Button variant="outline" size="sm">
              <RotateCcw className="w-4 h-4 mr-2" />
              Rollback
            </Button>
            <Button size="sm">
              <Play className="w-4 h-4 mr-2" />
              Deploy
            </Button>
          </div>
        </div>

        {/* Launch Status */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Rocket className="w-5 h-5" />
              <span>Launch Status</span>
            </CardTitle>
            <CardDescription>
              Current deployment readiness and checklist progress
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Overall Progress</span>
                <span className="text-sm font-bold">62%</span>
              </div>
              <Progress value={62} className="h-2" />
              
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-6">
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-500">5</div>
                  <div className="text-sm text-muted-foreground">Completed</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-500">1</div>
                  <div className="text-sm text-muted-foreground">In Progress</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-gray-400">2</div>
                  <div className="text-sm text-muted-foreground">Pending</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-red-500">0</div>
                  <div className="text-sm text-muted-foreground">Failed</div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Main Content */}
        <Tabs defaultValue="checklist" className="space-y-6">
          <TabsList>
            <TabsTrigger value="checklist">Launch Checklist</TabsTrigger>
            <TabsTrigger value="deployments">Deployments</TabsTrigger>
            <TabsTrigger value="release_notes">Release Notes</TabsTrigger>
            <TabsTrigger value="monitoring">Monitoring</TabsTrigger>
          </TabsList>

          <TabsContent value="checklist" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Pre-Launch Checklist</CardTitle>
                  <CardDescription>
                    Ensure all requirements are met before deployment
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {checklistItems.map((item) => (
                      <div key={item.id} className="flex items-center space-x-3">
                        {getStatusIcon(item.status)}
                        <div className="flex-1">
                          <div className="flex items-center justify-between">
                            <h4 className="font-medium">{item.name}</h4>
                            <Badge variant={item.status === "completed" ? "default" : "outline"}>
                              {item.status}
                            </Badge>
                          </div>
                          <p className="text-sm text-muted-foreground">{item.category}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Deployment Controls</CardTitle>
                  <CardDescription>
                    Manage deployment settings and triggers
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <h4 className="font-medium mb-3">Environment Selection</h4>
                    <div className="space-y-2">
                      <div className="flex items-center space-x-2">
                        <Checkbox id="staging" defaultChecked />
                        <label htmlFor="staging" className="text-sm">Staging Environment</label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Checkbox id="production" />
                        <label htmlFor="production" className="text-sm">Production Environment</label>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-medium mb-3">Deployment Options</h4>
                    <div className="space-y-2">
                      <div className="flex items-center space-x-2">
                        <Checkbox id="blue_green" />
                        <label htmlFor="blue_green" className="text-sm">Blue-Green Deployment</label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Checkbox id="canary" />
                        <label htmlFor="canary" className="text-sm">Canary Release</label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Checkbox id="rollback" defaultChecked />
                        <label htmlFor="rollback" className="text-sm">Auto-rollback on failure</label>
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-border">
                    <Button className="w-full" disabled>
                      <Play className="w-4 h-4 mr-2" />
                      Deploy to Staging
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="deployments" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Deployment History</CardTitle>
                <CardDescription>
                  Track all deployment attempts and their status
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {deployments.map((deployment) => (
                    <div key={deployment.id} className="flex items-center justify-between p-4 border border-border rounded-lg hover:bg-muted/50 transition-colors">
                      <div className="flex items-center space-x-4">
                        {getStatusIcon(deployment.status)}
                        <div>
                          <h4 className="font-medium">{deployment.environment} - {deployment.version}</h4>
                          <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                            <span>Deployed: {deployment.deployed_at}</span>
                            <span>Duration: {deployment.duration}</span>
                            <span>Commit: {deployment.commit}</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Badge variant={deployment.status === "success" ? "default" : "destructive"}>
                          {deployment.status}
                        </Badge>
                        <Button variant="outline" size="sm">
                          View Logs
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="release_notes" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Release Notes</CardTitle>
                <CardDescription>
                  Auto-generated release notes based on commits and changes
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="p-4 border border-border rounded-lg">
                    <h4 className="font-medium mb-2">Version 1.2.3</h4>
                    <div className="space-y-2 text-sm">
                      <div>
                        <h5 className="font-medium text-green-600">New Features</h5>
                        <ul className="list-disc list-inside ml-4 space-y-1">
                          <li>Added user authentication system</li>
                          <li>Implemented product search functionality</li>
                          <li>Added shopping cart feature</li>
                        </ul>
                      </div>
                      <div>
                        <h5 className="font-medium text-blue-600">Improvements</h5>
                        <ul className="list-disc list-inside ml-4 space-y-1">
                          <li>Enhanced UI responsiveness</li>
                          <li>Improved API performance</li>
                          <li>Updated documentation</li>
                        </ul>
                      </div>
                      <div>
                        <h5 className="font-medium text-red-600">Bug Fixes</h5>
                        <ul className="list-disc list-inside ml-4 space-y-1">
                          <li>Fixed login validation issue</li>
                          <li>Resolved cart calculation bug</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="monitoring" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Shield className="w-5 h-5" />
                    <span>Health Checks</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">API Health</span>
                      <Badge variant="default">Healthy</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Database</span>
                      <Badge variant="default">Healthy</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">External Services</span>
                      <Badge variant="outline">Degraded</Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Zap className="w-5 h-5" />
                    <span>Performance Metrics</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Response Time</span>
                      <span className="text-sm font-medium">245ms</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Uptime</span>
                      <span className="text-sm font-medium">99.9%</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Error Rate</span>
                      <span className="text-sm font-medium text-red-500">0.1%</span>
                    </div>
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