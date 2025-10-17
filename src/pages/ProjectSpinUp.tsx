import { useParams } from "react-router-dom";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Checkbox } from "@/components/ui/checkbox";
import { Separator } from "@/components/ui/separator";
import {
  Zap,
  Github,
  Settings,
  CheckCircle,
  Clock,
  AlertTriangle,
  Play,
  Pause,
  RotateCcw,
  Eye,
  EyeOff,
} from "lucide-react";

export default function ProjectSpinUp() {
  const { id } = useParams();

  const provisioningSteps = [
    { id: "repo", name: "Create Repository", status: "completed", description: "Setting up project repository" },
    { id: "ci", name: "Configure CI/CD", status: "completed", description: "GitHub Actions workflow setup" },
    { id: "env", name: "Create Environments", status: "in_progress", description: "Staging and production environments" },
    { id: "secrets", name: "Setup Secrets", status: "pending", description: "Environment variables and API keys" },
    { id: "portal", name: "Client Portal", status: "pending", description: "Branded client dashboard" },
    { id: "monitoring", name: "Monitoring", status: "pending", description: "Health checks and alerts" },
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      case "in_progress":
        return <Clock className="w-5 h-5 text-blue-500 animate-spin" />;
      case "pending":
        return <Clock className="w-5 h-5 text-gray-400" />;
      case "error":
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
            <h1 className="text-3xl font-bold">Project Spin-Up Console</h1>
            <p className="text-muted-foreground">
              Automatically provision infrastructure and setup for your project
            </p>
          </div>
          <div className="flex items-center space-x-2">
            <Button variant="outline" size="sm">
              <Eye className="w-4 h-4 mr-2" />
              Dry Run
            </Button>
            <Button variant="outline" size="sm">
              <RotateCcw className="w-4 h-4 mr-2" />
              Rollback
            </Button>
            <Button size="sm">
              <Play className="w-4 h-4 mr-2" />
              Start Provisioning
            </Button>
          </div>
        </div>

        {/* Provisioning Status */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Zap className="w-5 h-5" />
              <span>Provisioning Status</span>
            </CardTitle>
            <CardDescription>
              Track the progress of your project infrastructure setup
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Overall Progress</span>
                <span className="text-sm font-bold">50%</span>
              </div>
              <Progress value={50} className="h-2" />
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-500">2</div>
                  <div className="text-sm text-muted-foreground">Completed</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-500">1</div>
                  <div className="text-sm text-muted-foreground">In Progress</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-gray-400">3</div>
                  <div className="text-sm text-muted-foreground">Pending</div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Provisioning Steps */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Provisioning Steps</CardTitle>
              <CardDescription>
                Detailed breakdown of each provisioning step
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {provisioningSteps.map((step, index) => (
                  <div key={step.id} className="flex items-start space-x-3">
                    {getStatusIcon(step.status)}
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <h4 className="font-medium">{step.name}</h4>
                        <Badge variant={step.status === "completed" ? "default" : "outline"}>
                          {step.status}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">{step.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Configuration</CardTitle>
              <CardDescription>
                Configure your project settings and integrations
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Repository Settings */}
              <div>
                <h4 className="font-medium mb-3">Repository Settings</h4>
                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <Github className="w-4 h-4" />
                    <span className="text-sm">GitHub Integration</span>
                    <Badge variant="outline" className="ml-auto">Connected</Badge>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Repository Name</label>
                    <input 
                      type="text" 
                      defaultValue="ecommerce-platform" 
                      className="w-full px-3 py-2 border border-border rounded-md bg-background"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Template</label>
                    <select className="w-full px-3 py-2 border border-border rounded-md bg-background">
                      <option>React + Node.js</option>
                      <option>Next.js + Prisma</option>
                      <option>Vue.js + Express</option>
                    </select>
                  </div>
                </div>
              </div>

              <Separator />

              {/* Environment Settings */}
              <div>
                <h4 className="font-medium mb-3">Environment Settings</h4>
                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <Checkbox id="staging" defaultChecked />
                    <label htmlFor="staging" className="text-sm">Staging Environment</label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="production" defaultChecked />
                    <label htmlFor="production" className="text-sm">Production Environment</label>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Domain</label>
                    <input 
                      type="text" 
                      defaultValue="ecommerce.example.com" 
                      className="w-full px-3 py-2 border border-border rounded-md bg-background"
                    />
                  </div>
                </div>
              </div>

              <Separator />

              {/* Branding Settings */}
              <div>
                <h4 className="font-medium mb-3">Branding Settings</h4>
                <div className="space-y-3">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Primary Color</label>
                    <input 
                      type="color" 
                      defaultValue="#3B82F6" 
                      className="w-full h-10 border border-border rounded-md"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Logo URL</label>
                    <input 
                      type="url" 
                      placeholder="https://example.com/logo.png" 
                      className="w-full px-3 py-2 border border-border rounded-md bg-background"
                    />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Provision Logs */}
        <Card>
          <CardHeader>
            <CardTitle>Provision Logs</CardTitle>
            <CardDescription>
              Real-time logs of the provisioning process
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="bg-black text-green-400 p-4 rounded-lg font-mono text-sm h-64 overflow-y-auto">
              <div className="space-y-1">
                <div>[2024-01-15 10:30:15] Starting project provisioning...</div>
                <div>[2024-01-15 10:30:16] Creating GitHub repository...</div>
                <div className="text-green-500">[2024-01-15 10:30:18] ✓ Repository created successfully</div>
                <div>[2024-01-15 10:30:19] Setting up CI/CD pipeline...</div>
                <div className="text-green-500">[2024-01-15 10:30:22] ✓ CI/CD pipeline configured</div>
                <div>[2024-01-15 10:30:23] Creating staging environment...</div>
                <div className="text-yellow-500">[2024-01-15 10:30:25] ⏳ Environment creation in progress...</div>
                <div className="text-gray-500">[2024-01-15 10:30:26] Waiting for environment to be ready...</div>
                <div className="text-gray-500">[2024-01-15 10:30:27] This may take a few minutes...</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}