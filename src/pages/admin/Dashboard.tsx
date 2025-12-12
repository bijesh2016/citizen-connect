import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { FileText, Users, MessageSquare, TrendingUp, Activity, AlertCircle } from "lucide-react";

const AdminDashboard = () => {
  const stats = [
    { label: "Total Applications", value: "1,234", change: "+12%", icon: FileText, color: "text-primary" },
    { label: "Active Users", value: "856", change: "+8%", icon: Users, color: "text-secondary" },
    { label: "Open Complaints", value: "45", change: "-5%", icon: MessageSquare, color: "text-warning" },
    { label: "Resolved Today", value: "28", change: "+18%", icon: TrendingUp, color: "text-success" },
  ];

  const wardPerformance = [
    { ward: "Ward 1", applications: 156, complaints: 8, efficiency: "94%", status: "excellent" },
    { ward: "Ward 2", applications: 142, complaints: 12, efficiency: "89%", status: "good" },
    { ward: "Ward 3", applications: 178, complaints: 15, efficiency: "85%", status: "good" },
    { ward: "Ward 4", applications: 98, complaints: 10, efficiency: "78%", status: "average" },
  ];

  const recentApplications = [
    { id: "APP-1234", service: "Birth Certificate", ward: "Ward 1", status: "Pending", time: "2 mins ago" },
    { id: "APP-1235", service: "Marriage Registration", ward: "Ward 3", status: "Processing", time: "15 mins ago" },
    { id: "APP-1236", service: "Death Certificate", ward: "Ward 2", status: "Approved", time: "1 hour ago" },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-gradient-primary text-white py-8 px-6">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-3xl font-heading font-bold mb-2">Super Admin Dashboard</h1>
          <p className="text-white/90">Complete system overview and management</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8 animate-fade-in">
          {stats.map((stat) => (
            <Card key={stat.label} className="card-shadow hover-lift">
              <CardContent className="pt-6">
                <div className="flex items-start justify-between mb-4">
                  <div className={`p-3 rounded-xl bg-muted ${stat.color}`}>
                    <stat.icon className="h-6 w-6" />
                  </div>
                  <span className={`text-sm font-medium ${stat.change.startsWith('+') ? 'text-success' : 'text-destructive'}`}>
                    {stat.change}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground mb-1">{stat.label}</p>
                <h3 className="text-3xl font-bold">{stat.value}</h3>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Ward Performance */}
          <div className="lg:col-span-2">
            <Card className="card-shadow">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Activity className="h-5 w-5 text-primary" />
                  Ward Performance
                </CardTitle>
                <CardDescription>Performance metrics across all wards</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {wardPerformance.map((ward) => (
                    <div key={ward.ward} className="p-4 rounded-lg border bg-card hover-lift">
                      <div className="flex items-center justify-between mb-3">
                        <h4 className="font-semibold">{ward.ward}</h4>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          ward.status === 'excellent' ? 'bg-success/10 text-success' :
                          ward.status === 'good' ? 'bg-secondary/10 text-secondary' :
                          'bg-warning/10 text-warning'
                        }`}>
                          {ward.efficiency} Efficiency
                        </span>
                      </div>
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <p className="text-muted-foreground mb-1">Applications</p>
                          <p className="font-semibold">{ward.applications}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground mb-1">Complaints</p>
                          <p className="font-semibold">{ward.complaints}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Recent Applications */}
            <Card className="card-shadow mt-6">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="h-5 w-5 text-primary" />
                  Recent Applications
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {recentApplications.map((app) => (
                    <div key={app.id} className="flex items-center justify-between p-3 rounded-lg border hover:bg-muted/50 transition-colors">
                      <div>
                        <p className="font-medium text-sm">{app.id}</p>
                        <p className="text-sm text-muted-foreground">{app.service}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium">{app.ward}</p>
                        <p className="text-xs text-muted-foreground">{app.time}</p>
                      </div>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        app.status === 'Approved' ? 'bg-success/10 text-success' :
                        app.status === 'Processing' ? 'bg-secondary/10 text-secondary' :
                        'bg-warning/10 text-warning'
                      }`}>
                        {app.status}
                      </span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Quick Actions Sidebar */}
          <div className="space-y-6">
            <Card className="card-shadow">
              <CardHeader>
                <CardTitle className="text-lg">System Health</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm">Database</span>
                  <span className="text-sm font-medium text-success">Healthy</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">API Response</span>
                  <span className="text-sm font-medium text-success">142ms</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Active Users</span>
                  <span className="text-sm font-medium text-secondary">856</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Storage Used</span>
                  <span className="text-sm font-medium text-warning">68%</span>
                </div>
              </CardContent>
            </Card>

            <Card className="card-shadow bg-destructive/5 border-destructive/20">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-destructive">
                  <AlertCircle className="h-5 w-5" />
                  Alerts
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm mb-2">
                  <strong>3 complaints</strong> pending review for more than 48 hours
                </p>
                <p className="text-sm">
                  Ward 4 efficiency dropped below 80%
                </p>
              </CardContent>
            </Card>

            <Card className="card-shadow">
              <CardHeader>
                <CardTitle className="text-lg">Quick Stats</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm text-muted-foreground">Approval Rate</span>
                    <span className="text-sm font-medium">92%</span>
                  </div>
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <div className="h-full bg-success" style={{ width: '92%' }} />
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm text-muted-foreground">Avg. Processing Time</span>
                    <span className="text-sm font-medium">2.3 days</span>
                  </div>
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <div className="h-full bg-secondary" style={{ width: '76%' }} />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
