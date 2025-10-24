import { Sparkles, Github, Twitter, Linkedin } from "lucide-react";
import { Button } from "@/components/ui/button";

const Footer = () => {
  return (
    <footer className="bg-card border-t border-border">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <Sparkles className="h-8 w-8 text-primary" />
              <span className="text-2xl font-bold bg-gradient-primary bg-clip-text text-transparent">
                Giga
              </span>
            </div>
            <p className="text-muted-foreground mb-6 max-w-md">
              The AI-powered platform that transforms natural language into 
              production-ready web applications. Build faster, deploy easier.
            </p>
            <div className="flex space-x-4">
              <Button variant="ghost" size="icon">
                <Twitter className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon">
                <Github className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon">
                <Linkedin className="h-5 w-5" />
              </Button>
            </div>
          </div>
          
          {/* Product */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">Product</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-muted-foreground hover:text-foreground transition-smooth">Features</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-foreground transition-smooth">Pricing</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-foreground transition-smooth">Templates</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-foreground transition-smooth">Integrations</a></li>
            </ul>
          </div>
          
          {/* Company */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">Company</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-muted-foreground hover:text-foreground transition-smooth">About</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-foreground transition-smooth">Blog</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-foreground transition-smooth">Careers</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-foreground transition-smooth">Contact</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-border mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <div className="text-muted-foreground text-sm mb-4 md:mb-0">
            © 2024 Giga. All rights reserved.
          </div>
          <div className="flex space-x-6 text-sm">
            <a href="#" className="text-muted-foreground hover:text-foreground transition-smooth">Privacy Policy</a>
            <a href="#" className="text-muted-foreground hover:text-foreground transition-smooth">Terms of Service</a>
            <a href="#" className="text-muted-foreground hover:text-foreground transition-smooth">Security</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;