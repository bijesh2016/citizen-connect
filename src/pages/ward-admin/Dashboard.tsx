import { useState } from "react";
import { Link } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { 
  FileText, Users, AlertTriangle, Calendar, Search, Filter, 
  LogOut, Bell, ChevronDown, LayoutDashboard, ClipboardList, 
  MessageSquare, Megaphone, Settings
} from "lucide-react";
import { cn } from "@/lib/utils";
import { ApplicationsTable } from "@/components/ward-admin/ApplicationsTable";

const stats = [
  { label: "Pending Applications", value: 24, icon: FileText, color: "text-status-pending", bgColor: "bg-status-pending/10" },
  { label: "Open Complaints", value: 18, icon: AlertTriangle, color: "text-warning", bgColor: "bg-warning/10" },
  { label: "Today's Appointments", value: 8, icon: Calendar, color: "text-primary", bgColor: "bg-primary/10" },
  { label: "Citizens Served", value: 156, icon: Users, color: "text-status-approved", bgColor: "bg-status-approved/10" },
];

const navItems = [
  { label: "Dashboard", icon: LayoutDashboard, href: "/ward-admin/dashboard", active: true },
  { label: "Applications", icon: ClipboardList, href: "/ward-admin/applications" },
  { label: "Complaints", icon: MessageSquare, href: "/ward-admin/complaints" },
  { label: "Appointments", icon: Calendar, href: "/ward-admin/appointments" },
  { label: "Announcements", icon: Megaphone, href: "/ward-admin/announcements" },
  { label: "Settings", icon: Settings, href: "/ward-admin/settings" },
];

export default function WardAdminDashboard() {
  return (
    <div className="min-h-screen bg-background">
      {/* Sidebar */}
      <aside className="fixed left-0 top-0 z-40 h-screen w-64 border-r bg-card hidden lg:block">
        <div className="flex h-full flex-col">
          {/* Logo */}
          <div className="flex h-16 items-center gap-2 border-b px-6">
            <div className="p-2 bg-primary rounded-lg">
              <LayoutDashboard className="h-5 w-5 text-primary-foreground" />
            </div>
            <div>
              <h1 className="font-bold text-foreground">Ward Admin</h1>
              <p className="text-xs text-muted-foreground">Ward 1 - Central</p>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 space-y-1 p-4">
            {navItems.map((item) => (
              <Link
                key={item.label}
                to={item.href}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                  item.active
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                )}
              >
                <item.icon className="h-5 w-5" />
                {item.label}
              </Link>
            ))}
          </nav>

          {/* User */}
          <div className="border-t p-4">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                <span className="text-sm font-semibold text-primary">RK</span>
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium">Ramesh Kumar</p>
                <p className="text-xs text-muted-foreground">Ward Officer</p>
              </div>
              <Button variant="ghost" size="icon">
                <LogOut className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="lg:pl-64">
        {/* Header */}
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b bg-background/95 backdrop-blur px-6">
          <div>
            <h1 className="text-xl font-bold">Dashboard</h1>
            <p className="text-sm text-muted-foreground">Welcome back, Ramesh</p>
          </div>
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" className="relative">
              <Bell className="h-5 w-5" />
              <span className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-destructive text-[10px] font-medium text-destructive-foreground flex items-center justify-center">
                5
              </span>
            </Button>
          </div>
        </header>

        <div className="p-6 space-y-6">
          {/* Stats Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {stats.map((stat) => (
              <Card key={stat.label} className="card-shadow hover-lift">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">{stat.label}</p>
                      <p className={cn("text-3xl font-bold mt-1", stat.color)}>{stat.value}</p>
                    </div>
                    <div className={cn("p-3 rounded-xl", stat.bgColor)}>
                      <stat.icon className={cn("h-6 w-6", stat.color)} />
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Applications Table */}
          <ApplicationsTable />
        </div>
      </main>
    </div>
  );
}
