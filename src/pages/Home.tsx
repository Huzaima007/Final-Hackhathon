import { Link } from "react-router-dom";
import { Heart, Shield, Brain, Activity, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function Home() {
  const features = [
    {
      icon: Activity,
      title: "Track Vitals",
      description: "Monitor your blood pressure, heart rate, and other vital signs daily",
    },
    {
      icon: Brain,
      title: "AI Analysis",
      description: "Get intelligent insights from your medical reports using advanced AI",
    },
    {
      icon: Shield,
      title: "Secure Storage",
      description: "Your health data is encrypted and securely stored",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-secondary/5">
      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="flex items-center justify-center mb-6">
            <div className="flex items-center justify-center w-20 h-20 rounded-full bg-primary/10">
              <Heart className="h-10 w-10 text-primary" />
            </div>
          </div>
          <h1 className="text-5xl font-bold mb-6 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            HealthMate
          </h1>
          <p className="text-xl text-muted-foreground mb-8">
            Your Personal Health Assistant - Track vitals, manage reports, and get AI-powered health insights
          </p>
          <div className="flex gap-4 justify-center">
            <Button asChild size="lg">
              <Link to="/auth">
                Get Started
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link to="/auth">Login</Link>
            </Button>
          </div>
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <Card key={feature.title} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 mb-4">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle>{feature.title}</CardTitle>
                  <CardDescription>{feature.description}</CardDescription>
                </CardHeader>
              </Card>
            );
          })}
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-16">
        <Card className="max-w-4xl mx-auto bg-gradient-to-r from-primary/10 to-secondary/10 border-primary/20">
          <CardContent className="p-12 text-center">
            <h2 className="text-3xl font-bold mb-4">Take Control of Your Health Today</h2>
            <p className="text-muted-foreground mb-6 text-lg">
              Join thousands of users managing their health with HealthMate
            </p>
            <Button asChild size="lg">
              <Link to="/auth">Start Your Health Journey</Link>
            </Button>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
