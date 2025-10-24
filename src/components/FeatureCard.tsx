import { ReactNode } from "react";
import { Card } from "@/components/ui/card";

interface FeatureCardProps {
  icon: ReactNode;
  title: string;
  description: string;
  gradient?: boolean;
}

const FeatureCard = ({ icon, title, description, gradient = false }: FeatureCardProps) => {
  return (
    <Card className={`relative p-8 bg-gradient-card border-border hover:border-primary/50 transition-smooth group ${
      gradient ? "bg-gradient-secondary" : ""
    }`}>
      <div className="absolute inset-0 bg-gradient-primary opacity-0 group-hover:opacity-5 transition-smooth rounded-lg" />
      
      <div className="relative z-10">
        <div className="mb-4 p-3 bg-primary/10 rounded-lg w-fit group-hover:bg-primary/20 transition-smooth">
          {icon}
        </div>
        
        <h3 className="text-xl font-semibold mb-3 text-foreground group-hover:text-primary transition-smooth">
          {title}
        </h3>
        
        <p className="text-muted-foreground leading-relaxed">
          {description}
        </p>
      </div>
      
      <div className="absolute inset-0 rounded-lg shadow-card opacity-0 group-hover:opacity-100 transition-smooth" />
    </Card>
  );
};

export default FeatureCard;