import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "@/components/ui/resizable";
import { Maximize2, Minimize2, RotateCcw } from "lucide-react";
import CodeEnvironment from "./CodeEnvironment";
import ContextEnvironment from "./ContextEnvironment";

const DevelopmentEnvironment = () => {
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [code, setCode] = useState("");

  const toggleFullscreen = () => {
    setIsFullscreen(!isFullscreen);
  };

  const resetLayout = () => {
    // This would reset the resizable panels to default sizes
    console.log("Resetting layout");
  };

  return (
    <section className="py-20 px-4 bg-background">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            <span className="bg-gradient-primary bg-clip-text text-transparent">
              Development Environment
            </span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Code and context work together seamlessly. Watch your ideas transform into reality.
          </p>
        </div>

        <div className={`mx-auto bg-card border border-border rounded-xl overflow-hidden shadow-card ${
          isFullscreen ? "fixed inset-4 z-50" : "max-w-7xl h-[600px]"
        }`}>
          <div className="flex items-center justify-between p-3 border-b border-border bg-card/50">
            <div className="flex items-center gap-3">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-destructive"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                <div className="w-3 h-3 rounded-full bg-green-500"></div>
              </div>
              <span className="text-sm font-medium text-muted-foreground">Giga Development Environment</span>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="sm" onClick={resetLayout}>
                <RotateCcw className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="sm" onClick={toggleFullscreen}>
                {isFullscreen ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
              </Button>
            </div>
          </div>

          <ResizablePanelGroup direction="horizontal" className="h-full">
            <ResizablePanel defaultSize={65} minSize={30}>
              <CodeEnvironment onCodeChange={setCode} />
            </ResizablePanel>
            
            <ResizableHandle className="w-px bg-border hover:bg-primary/50 transition-colors" />
            
            <ResizablePanel defaultSize={35} minSize={25}>
              <ContextEnvironment />
            </ResizablePanel>
          </ResizablePanelGroup>
        </div>

        <div className="text-center mt-8">
          <p className="text-sm text-muted-foreground">
            The code environment and context environment are linked together, providing real-time synchronization
          </p>
        </div>
      </div>
    </section>
  );
};

export default DevelopmentEnvironment;