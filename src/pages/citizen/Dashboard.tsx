import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FileText, MessageSquare, Calendar, Bell, FileCheck, Award, MapPin, Clock } from "lucide-react";
import { Link } from "react-router-dom";

const Dashboard = () => {
  const services = [
    { 
      title: "Birth Certificate", 
      icon: Award, 
      description: "Apply for birth certificate",
      link: "/citizen/services/birth-certificate"
    },
    { 
      title: "Death Certificate", 
      icon: FileText, 
      description: "Apply for death certificate",
      link: "/citizen/services/death-certificate"
    },
    { 
      title: "Marriage Registration", 
      icon: FileCheck, 
      description: "Register your marriage",
      link: "/citizen/services/marriage"
    },
    { 
      title: "Recommendation Letter", 
      icon: FileText, 
      description: "Request recommendation letter",
      link: "/citizen/services/recommendation"
    },
    { 
      title: "Land Inquiry", 
      icon: MapPin, 
      description: "Submit land-related inquiry",
      link: "/citizen/services/land-inquiry"
    },
  ];

  const stats = [
    { label: "Applications", value: "3", subtext: "1 pending", icon: FileText, color: "text-primary" },
    { label: "Complaints", value: "1", subtext: "In progress", icon: MessageSquare, color: "text-warning" },
    { label: "Appointments", value: "2", subtext: "Upcoming", icon: Calendar, color: "text-secondary" },
  ];

  const recentActivity = [
    { title: "Birth Certificate", status: "Under Review", date: "2 days ago", statusColor: "text-warning" },
    { title: "Complaint #1234", status: "In Progress", date: "1 week ago", statusColor: "text-secondary" },
    { title: "Marriage Registration", status: "Approved", date: "2 weeks ago", statusColor: "text-success" },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-gradient-primary text-white py-8 px-6">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-3xl font-heading font-bold mb-2">Welcome back, John!</h1>
          <p className="text-white/90">Here's what's happening with your services</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 animate-fade-in">
          {stats.map((stat) => (
            <Card key={stat.label} className="card-shadow hover-lift">
              <CardContent className="pt-6">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">{stat.label}</p>
                    <h3 className="text-3xl font-bold mb-1">{stat.value}</h3>
                    <p className="text-sm text-muted-foreground">{stat.subtext}</p>
                  </div>
                  <div className={`p-3 rounded-xl bg-muted ${stat.color}`}>
                    <stat.icon className="h-6 w-6" />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Services Section */}
          <div className="lg:col-span-2 space-y-6">
            <Card className="card-shadow">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="h-5 w-5 text-primary" />
                  Available Services
                </CardTitle>
                <CardDescription>
                  Apply for certificates and municipal services
                </CardDescription>
              </CardHeader>
              <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {services.map((service) => (
                  <Link key={service.title} to={service.link}>
                    <Card className="hover-lift cursor-pointer border-2 border-transparent hover:border-primary transition-all">
                      <CardContent className="pt-6">
                        <service.icon className="h-10 w-10 text-primary mb-3" />
                        <h4 className="font-semibold mb-1">{service.title}</h4>
                        <p className="text-sm text-muted-foreground">{service.description}</p>
                      </CardContent>
                    </Card>
                  </Link>
                ))}
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card className="card-shadow">
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-wrap gap-3">
                <Link to="/citizen/complaints/new">
                  <Button variant="outline" className="gap-2">
                    <MessageSquare className="h-4 w-4" />
                    File Complaint
                  </Button>
                </Link>
                <Link to="/citizen/appointments">
                  <Button variant="outline" className="gap-2">
                    <Calendar className="h-4 w-4" />
                    Book Appointment
                  </Button>
                </Link>
                <Link to="/citizen/applications">
                  <Button variant="outline" className="gap-2">
                    <FileText className="h-4 w-4" />
                    Track Applications
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>

          {/* Recent Activity Sidebar */}
          <div className="space-y-6">
            <Card className="card-shadow">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="h-5 w-5 text-secondary" />
                  Recent Activity
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {recentActivity.map((activity, idx) => (
                  <div key={idx} className="pb-4 border-b last:border-0 last:pb-0">
                    <div className="flex items-start justify-between mb-1">
                      <h4 className="font-medium text-sm">{activity.title}</h4>
                      <span className={`text-xs font-medium ${activity.statusColor}`}>
                        {activity.status}
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground">{activity.date}</p>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="card-shadow bg-accent/10 border-accent/20">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-accent-foreground">
                  <Bell className="h-5 w-5" />
                  Announcements
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm mb-3">
                  Office will remain closed on December 25th for Christmas holiday.
                </p>
                <Link to="/citizen/notices">
                  <Button variant="outline" size="sm" className="w-full">
                    View All Notices
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
