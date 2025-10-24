import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Play, Code, Sparkles, ArrowRight } from "lucide-react";

const DemoSection = () => {
  return (
    <section className="py-24 bg-gradient-to-b from-background to-muted/30 relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-primary/10 rounded-full px-4 py-2 mb-6">
            <Play className="h-4 w-4 text-primary" />
            <span className="text-sm text-primary font-medium">See it in Action</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="text-foreground">Watch Giga create a</span>
            <br />
            <span className="bg-gradient-primary bg-clip-text text-transparent">complete app in seconds</span>
          </h2>
          
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-12">
            From natural language description to fully functional web application. 
            See how our AI transforms ideas into reality.
          </p>
        </div>
        
        <div className="max-w-5xl mx-auto">
          {/* Demo Video Placeholder */}
          <Card className="relative bg-gradient-card border-border shadow-card overflow-hidden group">
            <div className="aspect-video bg-gradient-to-br from-muted/50 to-muted/20 flex items-center justify-center">
              {/* Play button overlay */}
              <div className="absolute inset-0 bg-black/20 flex items-center justify-center group-hover:bg-black/30 transition-smooth cursor-pointer">
                <div className="bg-primary/90 backdrop-blur-sm rounded-full p-6 group-hover:scale-110 transition-spring shadow-glow">
                  <Play className="h-12 w-12 text-primary-foreground fill-current" />
                </div>
              </div>
              
              {/* Demo interface mockup */}
              <div className="w-full h-full p-8 relative">
                <div className="bg-background/80 backdrop-blur-sm rounded-lg p-6 h-full border border-border">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="flex gap-2">
                      <div className="w-3 h-3 bg-red-500 rounded-full" />
                      <div className="w-3 h-3 bg-yellow-500 rounded-full" />
                      <div className="w-3 h-3 bg-green-500 rounded-full" />
                    </div>
                    <div className="text-sm text-muted-foreground">Giga AI Builder</div>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="bg-muted/30 rounded-lg p-4">
                      <div className="text-sm text-foreground mb-2">Input:</div>
                      <div className="text-primary">"Create a task management app with user authentication"</div>
                    </div>
                    
                    <div className="flex items-center gap-2 text-primary">
                      <Sparkles className="h-4 w-4 animate-pulse" />
                      <div className="text-sm">AI is generating your app...</div>
                    </div>
                    
                    <div className="bg-muted/30 rounded-lg p-4">
                      <div className="text-sm text-foreground mb-2">Generated:</div>
                      <div className="flex items-center gap-2 text-green-400">
                        <Code className="h-4 w-4" />
                        <div className="text-sm">React + TypeScript + Supabase</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Card>
          
          <div className="text-center mt-12">
            <Button variant="hero" size="xl" className="group">
              Try It Now - It's Free
              <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-smooth" />
            </Button>
            <p className="text-sm text-muted-foreground mt-4">
              No credit card required • Get started in under 30 seconds
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DemoSection;