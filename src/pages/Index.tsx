import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Building2, FileText, MessageSquare, Calendar, Users, Award, Shield, Clock } from "lucide-react";
import { Link } from "react-router-dom";

const Index = () => {
  const features = [
    {
      icon: FileText,
      title: "Digital Services",
      description: "Apply for certificates and documents online without visiting offices"
    },
    {
      icon: MessageSquare,
      title: "Complaint Management",
      description: "Submit and track complaints with real-time status updates"
    },
    {
      icon: Calendar,
      title: "Appointment Booking",
      description: "Schedule meetings with municipal staff at your convenience"
    },
    {
      icon: Clock,
      title: "Quick Processing",
      description: "Faster approval times with efficient digital workflows"
    },
    {
      icon: Shield,
      title: "Secure Platform",
      description: "Your data is protected with enterprise-grade security"
    },
    {
      icon: Award,
      title: "Transparent System",
      description: "Track every step of your application with complete transparency"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <div className="bg-gradient-hero text-white">
        <div className="max-w-7xl mx-auto px-6 py-20">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
            <div className="flex-1 animate-fade-in">
              <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full mb-6">
                <Building2 className="h-4 w-4" />
                <span className="text-sm font-medium">Municipal Digital Services</span>
              </div>
              <h1 className="text-5xl lg:text-6xl font-heading font-bold mb-6 leading-tight">
                Empowering Citizens Through Digital Governance
              </h1>
              <p className="text-xl text-white/90 mb-8 leading-relaxed">
                Access municipal services, submit complaints, and track applications from anywhere, anytime. 
                Experience transparent, efficient, and citizen-centric governance.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/login">
                  <Button size="lg" className="bg-white text-primary hover:bg-white/90 text-lg px-8">
                    Citizen Login
                  </Button>
                </Link>
                <Link to="/register">
                  <Button size="lg" variant="outline" className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-primary text-lg px-8">
                    Register Now
                  </Button>
                </Link>
              </div>
            </div>
            <div className="flex-1 animate-scale-in">
              <div className="relative">
                <div className="absolute -inset-4 bg-white/10 rounded-3xl blur-2xl"></div>
                <Card className="relative card-shadow backdrop-blur-sm bg-white/95">
                  <CardContent className="p-8">
                    <div className="space-y-6">
                      <div className="flex items-center gap-4">
                        <div className="p-3 bg-primary/10 rounded-xl">
                          <Users className="h-6 w-6 text-primary" />
                        </div>
                        <div>
                          <p className="font-semibold text-foreground">1,200+ Citizens</p>
                          <p className="text-sm text-muted-foreground">Using our platform</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="p-3 bg-secondary/10 rounded-xl">
                          <FileText className="h-6 w-6 text-secondary" />
                        </div>
                        <div>
                          <p className="font-semibold text-foreground">5,000+ Applications</p>
                          <p className="text-sm text-muted-foreground">Processed digitally</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="p-3 bg-success/10 rounded-xl">
                          <Clock className="h-6 w-6 text-success" />
                        </div>
                        <div>
                          <p className="font-semibold text-foreground">70% Faster</p>
                          <p className="text-sm text-muted-foreground">Than traditional methods</p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl font-heading font-bold mb-4">
              Why Choose Digital Governance?
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Modern, efficient, and transparent municipal services designed for the digital age
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, idx) => (
              <Card key={idx} className="card-shadow hover-lift" style={{ animationDelay: `${idx * 100}ms` }}>
                <CardContent className="pt-6">
                  <div className="p-3 bg-primary/10 rounded-xl inline-flex mb-4">
                    <feature.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-muted py-16 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-heading font-bold mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            Join thousands of citizens already using our digital platform
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/register">
              <Button size="lg" className="text-lg px-8">
                Create Account
              </Button>
            </Link>
            <Link to="/admin/login">
              <Button size="lg" variant="outline" className="text-lg px-8">
                Staff/Admin Login
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-sidebar text-sidebar-foreground py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Building2 className="h-6 w-6" />
                <span className="font-heading font-bold text-lg">Municipal Portal</span>
              </div>
              <p className="text-sm text-sidebar-foreground/70">
                Digital governance for modern municipalities
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Services</h4>
              <ul className="space-y-2 text-sm text-sidebar-foreground/70">
                <li>Birth Certificate</li>
                <li>Death Certificate</li>
                <li>Marriage Registration</li>
                <li>Land Inquiry</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-sm text-sidebar-foreground/70">
                <li>Help Center</li>
                <li>Contact Us</li>
                <li>FAQs</li>
                <li>Guidelines</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-sidebar-foreground/70">
                <li>Privacy Policy</li>
                <li>Terms of Service</li>
                <li>Accessibility</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-sidebar-border mt-8 pt-8 text-center text-sm text-sidebar-foreground/70">
            <p>&copy; 2025 Municipal Digital Governance System. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
