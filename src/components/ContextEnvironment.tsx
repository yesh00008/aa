import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { Brain, Database, FileText, Layers, Search } from "lucide-react";

const ContextEnvironment = () => {
  const [activeTab, setActiveTab] = useState("context");

  const contextItems = [
    {
      type: "file",
      name: "App.tsx",
      status: "active",
      description: "Main application component with React hooks"
    },
    {
      type: "component",
      name: "Button",
      status: "imported",
      description: "UI button component from design system"
    },
    {
      type: "style",
      name: "App.css",
      status: "linked",
      description: "Main stylesheet with custom properties"
    },
    {
      type: "api",
      name: "User API",
      status: "connected",
      description: "RESTful API for user management"
    }
  ];

  const getIcon = (type: string) => {
    switch (type) {
      case "file":
        return <FileText className="h-4 w-4" />;
      case "component":
        return <Layers className="h-4 w-4" />;
      case "style":
        return <FileText className="h-4 w-4" />;
      case "api":
        return <Database className="h-4 w-4" />;
      default:
        return <FileText className="h-4 w-4" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-primary/10 text-primary border-primary/20";
      case "imported":
        return "bg-accent/10 text-accent-foreground border-accent/20";
      case "linked":
        return "bg-secondary/10 text-secondary-foreground border-secondary/20";
      case "connected":
        return "bg-primary/10 text-primary border-primary/20";
      default:
        return "bg-muted/10 text-muted-foreground border-muted/20";
    }
  };

  return (
    <div className="h-full bg-card border border-border rounded-lg overflow-hidden">
      <div className="flex items-center justify-between p-3 border-b border-border bg-card/50">
        <div className="flex items-center gap-2">
          <Brain className="h-4 w-4 text-primary" />
          <span className="text-sm font-medium">Context Environment</span>
        </div>
        <Button variant="ghost" size="sm">
          <Search className="h-4 w-4" />
        </Button>
      </div>
      
      <Tabs value={activeTab} onValueChange={setActiveTab} className="h-full">
        <TabsList className="w-full justify-start bg-transparent border-b border-border rounded-none p-0">
          <TabsTrigger value="context" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary">
            Context
          </TabsTrigger>
          <TabsTrigger value="history" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary">
            History
          </TabsTrigger>
          <TabsTrigger value="dependencies" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary">
            Dependencies
          </TabsTrigger>
        </TabsList>
        
        <TabsContent value="context" className="h-full m-0">
          <ScrollArea className="h-full">
            <div className="p-4 space-y-3">
              {contextItems.map((item, index) => (
                <div
                  key={index}
                  className="flex items-start gap-3 p-3 bg-background/50 rounded-lg border border-border/50 hover:border-border transition-smooth"
                >
                  <div className="text-muted-foreground mt-0.5">
                    {getIcon(item.type)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-medium text-foreground">{item.name}</span>
                      <Badge variant="outline" className={getStatusColor(item.status)}>
                        {item.status}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </ScrollArea>
        </TabsContent>
        
        <TabsContent value="history" className="h-full m-0">
          <ScrollArea className="h-full">
            <div className="p-4 space-y-2">
              <div className="text-sm text-muted-foreground border-l-2 border-primary pl-3 py-2">
                <span className="font-medium text-foreground">Added Button component</span>
                <div className="text-xs mt-1">2 minutes ago</div>
              </div>
              <div className="text-sm text-muted-foreground border-l-2 border-border pl-3 py-2">
                <span className="font-medium text-foreground">Created App.tsx</span>
                <div className="text-xs mt-1">5 minutes ago</div>
              </div>
              <div className="text-sm text-muted-foreground border-l-2 border-border pl-3 py-2">
                <span className="font-medium text-foreground">Initialized project</span>
                <div className="text-xs mt-1">10 minutes ago</div>
              </div>
            </div>
          </ScrollArea>
        </TabsContent>
        
        <TabsContent value="dependencies" className="h-full m-0">
          <ScrollArea className="h-full">
            <div className="p-4 space-y-2">
              <div className="flex items-center justify-between p-2 bg-background/50 rounded border border-border/50">
                <span className="text-sm font-medium">react</span>
                <Badge variant="outline">^18.3.1</Badge>
              </div>
              <div className="flex items-center justify-between p-2 bg-background/50 rounded border border-border/50">
                <span className="text-sm font-medium">typescript</span>
                <Badge variant="outline">^5.5.3</Badge>
              </div>
              <div className="flex items-center justify-between p-2 bg-background/50 rounded border border-border/50">
                <span className="text-sm font-medium">tailwindcss</span>
                <Badge variant="outline">^3.4.0</Badge>
              </div>
            </div>
          </ScrollArea>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default ContextEnvironment;