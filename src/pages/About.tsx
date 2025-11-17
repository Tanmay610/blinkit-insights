import { Card } from "@/components/ui/card";
import { Code, Database, TrendingUp, Users, Sparkles } from "lucide-react";

const About = () => {
  const technologies = [
    { name: "Flask", description: "Backend API framework" },
    { name: "Pandas", description: "Data manipulation & analysis" },
    { name: "Scikit-learn", description: "Machine learning models" },
    { name: "React", description: "Frontend framework" },
    { name: "Recharts", description: "Data visualization" },
    { name: "TailwindCSS", description: "Styling & design system" },
  ];

  const features = [
    {
      icon: Database,
      title: "Comprehensive Data Analysis",
      description: "Analyzing Blinkit's extensive grocery sales dataset across multiple outlets and product categories",
    },
    {
      icon: TrendingUp,
      title: "Sales Prediction",
      description: "ML-powered sales forecasting based on product attributes and outlet characteristics",
    },
    {
      icon: Sparkles,
      title: "Interactive Dashboards",
      description: "Real-time visualizations with filters for deep insights into sales patterns",
    },
    {
      icon: Users,
      title: "Business Intelligence",
      description: "Actionable insights for inventory management and strategic planning",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-5xl mx-auto space-y-12">
          {/* Header */}
          <div className="text-center animate-slide-up">
            <h1 className="text-4xl font-bold mb-4">About Blinkit Insights</h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              A comprehensive data analysis and machine learning project for understanding and predicting grocery sales patterns
            </p>
          </div>

          {/* Overview */}
          <Card className="p-8 animate-fade-in">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-primary/10 rounded-xl">
                <Code className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h2 className="text-2xl font-bold mb-3">Project Overview</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Blinkit Insights is a full-stack data analytics platform designed to analyze grocery sales data from Blinkit's extensive retail network. 
                  This project combines advanced data science techniques with modern web technologies to provide actionable business intelligence 
                  through interactive visualizations and predictive modeling.
                </p>
              </div>
            </div>
          </Card>

          {/* Goals */}
          <Card className="p-8 animate-fade-in">
            <h2 className="text-2xl font-bold mb-6">Project Goals</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {features.map((feature, index) => (
                <div key={index} className="flex gap-4">
                  <div className="p-3 bg-primary/10 rounded-xl h-fit">
                    <feature.icon className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-2">{feature.title}</h3>
                    <p className="text-sm text-muted-foreground">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Technology Stack */}
          <Card className="p-8 animate-fade-in">
            <h2 className="text-2xl font-bold mb-6">Technology Stack</h2>
            <div className="grid md:grid-cols-3 gap-4">
              {technologies.map((tech, index) => (
                <div key={index} className="p-4 bg-muted/50 rounded-lg hover:bg-muted transition-colors">
                  <h3 className="font-semibold mb-1">{tech.name}</h3>
                  <p className="text-sm text-muted-foreground">{tech.description}</p>
                </div>
              ))}
            </div>
          </Card>

          {/* Dataset */}
          <Card className="p-8 animate-fade-in">
            <h2 className="text-2xl font-bold mb-4">Dataset Description</h2>
            <p className="text-muted-foreground mb-6">
              The project uses the <code className="px-2 py-1 bg-muted rounded">blinkit_combined_cleaned.csv</code> dataset 
              containing comprehensive sales information from Blinkit's retail operations.
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <h3 className="font-semibold mb-3">Key Attributes</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• <strong>Item Details:</strong> Type, Weight, MRP, Visibility</li>
                  <li>• <strong>Outlet Info:</strong> Type, Size, Location Tier</li>
                  <li>• <strong>Performance:</strong> Sales, Rating</li>
                  <li>• <strong>Categories:</strong> 16+ product types</li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold mb-3">Coverage</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Multiple outlet types & sizes</li>
                  <li>• Tier 1, 2, and 3 city locations</li>
                  <li>• Comprehensive product catalog</li>
                  <li>• Historical sales performance</li>
                </ul>
              </div>
            </div>
          </Card>

          {/* Author */}
          <Card className="p-8 animate-fade-in bg-gradient-to-br from-primary/5 to-secondary/5">
            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-primary to-blinkit-green-light rounded-full mx-auto mb-4 flex items-center justify-center text-2xl font-bold text-white">
                T
              </div>
              <h2 className="text-2xl font-bold mb-2">Made by Tanmay</h2>
              <p className="text-muted-foreground mb-4">
                B.Tech in AI & Future Tech<br />
                Chitkara University
              </p>
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full text-sm">
                <Sparkles className="h-4 w-4 text-primary" />
                <span>Built with passion for data science & web development</span>
              </div>
            </div>
          </Card>

          {/* Footer Note */}
          <div className="text-center text-sm text-muted-foreground animate-fade-in">
            <p>
              This project demonstrates the integration of machine learning, data analytics, and modern web technologies 
              to solve real-world business problems.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
