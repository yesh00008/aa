import { useState } from "react";
import { Button } from "@/components/ui/button";
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { AI_MODELS, getModelsByCategory, type AIModel } from "@/lib/models";
import { ChevronDown, Info, Zap, Code, Globe, Brain, Search } from "lucide-react";

interface ModelSelectorProps {
  selectedModel: string;
  onModelChange: (modelId: string) => void;
}

const categoryIcons = {
  reasoning: Brain,
  coding: Code,
  general: Zap,
  multilingual: Globe,
  research: Search,
};

const ModelSelector = ({ selectedModel, onModelChange }: ModelSelectorProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const currentModel = AI_MODELS.find(model => model.id === selectedModel);

  const categories = ['general', 'reasoning', 'coding', 'multilingual', 'research'] as const;

  return (
    <div className="flex items-center gap-2">
      <Select value={selectedModel} onValueChange={onModelChange}>
        <SelectTrigger className="w-[200px] bg-white/80 border-slate-200 dark:bg-slate-800 dark:border-slate-600">
          <SelectValue placeholder="Select a model">
            <div className="flex items-center gap-2">
              <span className="text-lg">{currentModel?.icon}</span>
              <span className="text-sm font-medium">{currentModel?.name}</span>
            </div>
          </SelectValue>
        </SelectTrigger>
        <SelectContent className="bg-white/95 backdrop-blur-xl border-slate-200 dark:bg-slate-800/95 dark:border-slate-600">
          {AI_MODELS.map((model) => (
            <SelectItem 
              key={model.id} 
              value={model.id}
              className="cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-700"
            >
              <div className="flex items-center gap-3 w-full">
                <span className="text-lg">{model.icon}</span>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-medium">{model.name}</span>
                    <Badge 
                      variant="secondary" 
                      className="text-xs bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-300"
                    >
                      {model.availability}
                    </Badge>
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 truncate">
                    {model.provider} • {model.category}
                  </div>
                </div>
              </div>
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogTrigger asChild>
          <Button 
            variant="ghost" 
            size="sm"
            className="h-8 w-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 hover:text-slate-900 dark:bg-slate-700 dark:hover:bg-slate-600 dark:text-slate-300 dark:hover:text-white"
          >
            <Info className="h-4 w-4" />
          </Button>
        </DialogTrigger>
        <DialogContent className="max-w-4xl h-[80vh] bg-white/95 backdrop-blur-xl border-slate-200 dark:bg-slate-900/95 dark:border-slate-600">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold text-slate-900 dark:text-white">
              AI Models Library
            </DialogTitle>
            <DialogDescription className="text-slate-600 dark:text-slate-300">
              Explore available AI models and their capabilities
            </DialogDescription>
          </DialogHeader>
          
          <Tabs defaultValue="general" className="flex-1 overflow-hidden">
            <TabsList className="grid w-full grid-cols-5 bg-slate-100 dark:bg-slate-800">
              {categories.map((category) => {
                const Icon = categoryIcons[category];
                return (
                  <TabsTrigger 
                    key={category} 
                    value={category}
                    className="flex items-center gap-2 data-[state=active]:bg-white dark:data-[state=active]:bg-slate-700"
                  >
                    <Icon className="h-4 w-4" />
                    <span className="capitalize">{category}</span>
                  </TabsTrigger>
                );
              })}
            </TabsList>
            
            {categories.map((category) => (
              <TabsContent 
                key={category} 
                value={category} 
                className="flex-1 overflow-y-auto space-y-4 mt-4"
              >
                <div className="grid gap-4">
                  {getModelsByCategory(category).map((model) => (
                    <div 
                      key={model.id}
                      className="p-4 rounded-lg border bg-white/50 backdrop-blur-sm border-slate-200 hover:bg-white/80 transition-all dark:bg-slate-800/50 dark:border-slate-600 dark:hover:bg-slate-800/80"
                    >
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <span className="text-2xl">{model.icon}</span>
                          <div>
                            <div className="flex items-center gap-2">
                              <h3 className="font-semibold text-slate-900 dark:text-white">
                                {model.name}
                              </h3>
                              <Badge 
                                variant="secondary"
                                className="bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-300"
                              >
                                {model.provider}
                              </Badge>
                              {model.parameters && (
                                <Badge 
                                  variant="outline"
                                  className="border-purple-200 text-purple-700 dark:border-purple-700 dark:text-purple-300"
                                >
                                  {model.parameters}
                                </Badge>
                              )}
                            </div>
                            <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
                              {model.description}
                            </p>
                          </div>
                        </div>
                        <Button
                          size="sm"
                          onClick={() => {
                            onModelChange(model.id);
                            setIsOpen(false);
                          }}
                          className="bg-purple-600 hover:bg-purple-700 text-white"
                        >
                          Select
                        </Button>
                      </div>
                      
                      <div className="mb-3">
                        <h4 className="text-sm font-medium text-slate-900 dark:text-white mb-2">
                          Use Case:
                        </h4>
                        <p className="text-sm text-slate-600 dark:text-slate-300">
                          {model.useCase}
                        </p>
                      </div>
                      
                      <div>
                        <h4 className="text-sm font-medium text-slate-900 dark:text-white mb-2">
                          Key Features:
                        </h4>
                        <div className="flex flex-wrap gap-1">
                          {model.keyFeatures.map((feature, index) => (
                            <Badge 
                              key={index}
                              variant="outline"
                              className="text-xs border-slate-300 text-slate-600 dark:border-slate-600 dark:text-slate-300"
                            >
                              {feature}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default ModelSelector;