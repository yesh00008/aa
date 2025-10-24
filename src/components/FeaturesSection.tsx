import { 
  MessageSquare, 
  Palette, 
  Eye, 
  Database, 
  Bug, 
  Cloud,
  Users,
  Sparkles
} from "lucide-react";
import FeatureCard from "./FeatureCard";

const FeaturesSection = () => {
  const features = [
    {
      icon: <MessageSquare className="h-6 w-6 text-primary" />,
      title: "Natural Language to Code",
      description: "Describe your app in plain English and watch our AI generate full-stack code instantly with support for multiple frameworks."
    },
    {
      icon: <Palette className="h-6 w-6 text-primary" />,
      title: "AI-Powered Design",
      description: "Generate beautiful, responsive layouts and UI components that automatically adapt to any screen size with modern design principles."
    },
    {
      icon: <Eye className="h-6 w-6 text-primary" />,
      title: "Visual Editor",
      description: "Fine-tune your application with our interactive visual editor. Make changes and see them reflected in the code immediately."
    },
    {
      icon: <Database className="h-6 w-6 text-primary" />,
      title: "Backend Integration",
      description: "Seamlessly connect to Supabase, Firebase, and other backend services with built-in authentication and data management templates."
    },
    {
      icon: <Bug className="h-6 w-6 text-primary" />,
      title: "Smart Debugging",
      description: "Our AI automatically detects errors, suggests optimizations, and runs comprehensive tests to ensure your app works perfectly."
    },
    {
      icon: <Cloud className="h-6 w-6 text-primary" />,
      title: "One-Click Deployment",
      description: "Deploy your applications instantly to AWS, Google Cloud, or Azure with automatic scaling and continuous deployment."
    },
    {
      icon: <Users className="h-6 w-6 text-primary" />,
      title: "User-Friendly Interface",
      description: "Designed for both technical and non-technical users with intuitive workflows and clear guidance throughout the process."
    },
    {
      icon: <Sparkles className="h-6 w-6 text-primary" />,
      title: "Smart Customization",
      description: "Personalize your applications with AI-assisted branding, styling, and feature suggestions that enhance user experience."
    }
  ];

  return (
    <section id="features" className="py-24 bg-background relative">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-primary/10 rounded-full px-4 py-2 mb-6">
            <Sparkles className="h-4 w-4 text-primary" />
            <span className="text-sm text-primary font-medium">Features</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="text-foreground">Everything you need to</span>
            <br />
            <span className="bg-gradient-primary bg-clip-text text-transparent">build amazing apps</span>
          </h2>
          
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Our comprehensive platform provides all the tools and integrations you need 
            to transform ideas into production-ready applications.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <FeatureCard
              key={index}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
              gradient={index === 3 || index === 7}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;