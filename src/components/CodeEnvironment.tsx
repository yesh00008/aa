import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Code, FileText, Play, Settings } from "lucide-react";

interface CodeEnvironmentProps {
  onCodeChange?: (code: string) => void;
}

const CodeEnvironment = ({ onCodeChange }: CodeEnvironmentProps) => {
  const [activeTab, setActiveTab] = useState("app");
  const [code, setCode] = useState(`import React from 'react';
import './App.css';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>Welcome to your Giga App</h1>
        <p>Start building something amazing!</p>
      </header>
    </div>
  );
}

export default App;`);

  const handleCodeChange = (newCode: string) => {
    setCode(newCode);
    onCodeChange?.(newCode);
  };

  return (
    <div className="h-full bg-card border border-border rounded-lg overflow-hidden">
      <div className="flex items-center justify-between p-3 border-b border-border bg-card/50">
        <div className="flex items-center gap-2">
          <Code className="h-4 w-4 text-primary" />
          <span className="text-sm font-medium">Code Environment</span>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="sm">
            <Settings className="h-4 w-4" />
          </Button>
          <Button variant="outline" size="sm">
            <Play className="h-4 w-4 mr-1" />
            Run
          </Button>
        </div>
      </div>
      
      <Tabs value={activeTab} onValueChange={setActiveTab} className="h-full">
        <TabsList className="w-full justify-start bg-transparent border-b border-border rounded-none p-0">
          <TabsTrigger value="app" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary">
            <FileText className="h-4 w-4 mr-1" />
            App.tsx
          </TabsTrigger>
          <TabsTrigger value="styles" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary">
            <FileText className="h-4 w-4 mr-1" />
            App.css
          </TabsTrigger>
        </TabsList>
        
        <TabsContent value="app" className="h-full m-0">
          <textarea
            value={code}
            onChange={(e) => handleCodeChange(e.target.value)}
            className="w-full h-full bg-background text-foreground font-mono text-sm p-4 border-0 resize-none focus:outline-none"
            spellCheck={false}
          />
        </TabsContent>
        
        <TabsContent value="styles" className="h-full m-0">
          <textarea
            value={`.App {
  text-align: center;
}

.App-header {
  background: linear-gradient(135deg, hsl(263 85% 65%), hsl(280 100% 75%));
  padding: 40px;
  color: white;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

h1 {
  font-size: 2.5rem;
  margin-bottom: 1rem;
}

p {
  font-size: 1.2rem;
  opacity: 0.9;
}`}
            className="w-full h-full bg-background text-foreground font-mono text-sm p-4 border-0 resize-none focus:outline-none"
            spellCheck={false}
            readOnly
          />
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default CodeEnvironment;