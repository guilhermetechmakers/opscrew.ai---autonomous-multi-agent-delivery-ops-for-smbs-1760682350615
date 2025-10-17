import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  CreditCard,
  DollarSign,
  Calendar,
  Download,
  Plus,
  CheckCircle,
  AlertTriangle,
  Clock,
} from "lucide-react";

export default function BillingCheckout() {
  const subscription = {
    plan: "Professional",
    status: "active",
    current_period_start: "2024-01-01",
    current_period_end: "2024-02-01",
    amount: 299,
    currency: "USD",
    next_billing_date: "2024-02-01",
  };

  const usage = {
    projects: 8,
    projects_limit: 10,
    storage_gb: 45,
    storage_limit: 50,
    api_calls: 12500,
    api_calls_limit: 15000,
    meeting_minutes: 1200,
    meeting_minutes_limit: 2000,
  };

  const invoices = [
    {
      id: "INV-001",
      date: "2024-01-01",
      amount: 299,
      status: "paid",
      download_url: "#",
    },
    {
      id: "INV-002",
      date: "2023-12-01",
      amount: 299,
      status: "paid",
      download_url: "#",
    },
    {
      id: "INV-003",
      date: "2023-11-01",
      amount: 299,
      status: "paid",
      download_url: "#",
    },
  ];

  const plans = [
    {
      name: "Starter",
      price: 99,
      period: "month",
      description: "Perfect for small teams getting started",
      features: [
        "Up to 3 projects",
        "2 AI agents",
        "Basic integrations",
        "Email support",
        "5GB storage",
      ],
      current: false,
    },
    {
      name: "Professional",
      price: 299,
      period: "month",
      description: "For growing teams with advanced needs",
      features: [
        "Unlimited projects",
        "All AI agents",
        "Advanced integrations",
        "Priority support",
        "50GB storage",
        "Custom branding",
        "API access",
      ],
      current: true,
    },
    {
      name: "Enterprise",
      price: "Custom",
      period: "",
      description: "For large organizations with custom requirements",
      features: [
        "Everything in Professional",
        "Dedicated support",
        "Custom integrations",
        "On-premise deployment",
        "Unlimited storage",
        "SLA guarantees",
        "Custom training",
      ],
      current: false,
    },
  ];

  const getUsagePercentage = (used: number, limit: number) => {
    return Math.round((used / limit) * 100);
  };

  const getUsageColor = (percentage: number) => {
    if (percentage >= 90) return "text-red-500";
    if (percentage >= 75) return "text-yellow-500";
    return "text-green-500";
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Billing & Checkout</h1>
            <p className="text-muted-foreground">
              Manage your subscription, usage, and payment methods
            </p>
          </div>
          <div className="flex items-center space-x-2">
            <Button variant="outline" size="sm">
              <Download className="w-4 h-4 mr-2" />
              Export
            </Button>
            <Button size="sm">
              <Plus className="w-4 h-4 mr-2" />
              Upgrade Plan
            </Button>
          </div>
        </div>

        {/* Current Subscription */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <CreditCard className="w-5 h-5" />
              <span>Current Subscription</span>
            </CardTitle>
            <CardDescription>
              Your active subscription and billing information
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Plan</p>
                <p className="text-2xl font-bold">{subscription.plan}</p>
                <Badge variant="default" className="mt-1">Active</Badge>
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Amount</p>
                <p className="text-2xl font-bold">${subscription.amount}/month</p>
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Current Period</p>
                <p className="text-sm">
                  {new Date(subscription.current_period_start).toLocaleDateString()} - {new Date(subscription.current_period_end).toLocaleDateString()}
                </p>
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Next Billing</p>
                <p className="text-sm">{new Date(subscription.next_billing_date).toLocaleDateString()}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Usage Overview */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <DollarSign className="w-5 h-5" />
              <span>Usage Overview</span>
            </CardTitle>
            <CardDescription>
              Track your current usage against plan limits
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium">Projects</span>
                  <span className={`text-sm font-bold ${getUsageColor(getUsagePercentage(usage.projects, usage.projects_limit))}`}>
                    {usage.projects}/{usage.projects_limit}
                  </span>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div
                    className="bg-primary h-2 rounded-full"
                    style={{ width: `${getUsagePercentage(usage.projects, usage.projects_limit)}%` }}
                  />
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium">Storage</span>
                  <span className={`text-sm font-bold ${getUsageColor(getUsagePercentage(usage.storage_gb, usage.storage_limit))}`}>
                    {usage.storage_gb}GB/{usage.storage_limit}GB
                  </span>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div
                    className="bg-primary h-2 rounded-full"
                    style={{ width: `${getUsagePercentage(usage.storage_gb, usage.storage_limit)}%` }}
                  />
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium">API Calls</span>
                  <span className={`text-sm font-bold ${getUsageColor(getUsagePercentage(usage.api_calls, usage.api_calls_limit))}`}>
                    {usage.api_calls.toLocaleString()}/{usage.api_calls_limit.toLocaleString()}
                  </span>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div
                    className="bg-primary h-2 rounded-full"
                    style={{ width: `${getUsagePercentage(usage.api_calls, usage.api_calls_limit)}%` }}
                  />
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium">Meeting Minutes</span>
                  <span className={`text-sm font-bold ${getUsageColor(getUsagePercentage(usage.meeting_minutes, usage.meeting_minutes_limit))}`}>
                    {usage.meeting_minutes}/{usage.meeting_minutes_limit}
                  </span>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div
                    className="bg-primary h-2 rounded-full"
                    style={{ width: `${getUsagePercentage(usage.meeting_minutes, usage.meeting_minutes_limit)}%` }}
                  />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Main Content */}
        <Tabs defaultValue="plans" className="space-y-6">
          <TabsList>
            <TabsTrigger value="plans">Plans</TabsTrigger>
            <TabsTrigger value="invoices">Invoices</TabsTrigger>
            <TabsTrigger value="payment_methods">Payment Methods</TabsTrigger>
            <TabsTrigger value="usage">Usage Details</TabsTrigger>
          </TabsList>

          <TabsContent value="plans" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {plans.map((plan) => (
                <Card key={plan.name} className={plan.current ? "ring-2 ring-primary" : ""}>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-lg">{plan.name}</CardTitle>
                      {plan.current && (
                        <Badge variant="default">Current Plan</Badge>
                      )}
                    </div>
                    <CardDescription>{plan.description}</CardDescription>
                    <div className="flex items-baseline">
                      <span className="text-3xl font-bold">
                        {typeof plan.price === "number" ? `$${plan.price}` : plan.price}
                      </span>
                      <span className="text-muted-foreground ml-1">/{plan.period}</span>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2 mb-6">
                      {plan.features.map((feature) => (
                        <li key={feature} className="flex items-center text-sm">
                          <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                    <Button
                      className="w-full"
                      variant={plan.current ? "outline" : "default"}
                      disabled={plan.current}
                    >
                      {plan.current ? "Current Plan" : "Select Plan"}
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="invoices" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Invoice History</CardTitle>
                <CardDescription>
                  View and download your past invoices
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {invoices.map((invoice) => (
                    <div key={invoice.id} className="flex items-center justify-between p-4 border border-border rounded-lg hover:bg-muted/50 transition-colors">
                      <div className="flex items-center space-x-4">
                        <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                          <CheckCircle className="w-4 h-4 text-green-600" />
                        </div>
                        <div>
                          <h4 className="font-medium">{invoice.id}</h4>
                          <p className="text-sm text-muted-foreground">
                            {new Date(invoice.date).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-4">
                        <div className="text-right">
                          <div className="text-sm font-medium">${invoice.amount}</div>
                          <div className="text-xs text-muted-foreground">{invoice.status}</div>
                        </div>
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

          <TabsContent value="payment_methods" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Payment Methods</CardTitle>
                <CardDescription>
                  Manage your payment methods and billing information
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 border border-border rounded-lg">
                    <div className="flex items-center space-x-4">
                      <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                        <CreditCard className="w-4 h-4 text-blue-600" />
                      </div>
                      <div>
                        <h4 className="font-medium">Visa ending in 4242</h4>
                        <p className="text-sm text-muted-foreground">Expires 12/25</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge variant="default">Default</Badge>
                      <Button variant="outline" size="sm">
                        Edit
                      </Button>
                    </div>
                  </div>
                  <Button variant="outline" className="w-full">
                    <Plus className="w-4 h-4 mr-2" />
                    Add Payment Method
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="usage" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Detailed Usage</CardTitle>
                <CardDescription>
                  Detailed breakdown of your usage across all services
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-64 flex items-center justify-center text-muted-foreground">
                  Detailed usage charts and analytics would be displayed here
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
}