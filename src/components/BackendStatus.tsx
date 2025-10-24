import { useState, useEffect } from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { Server, ServerOff, RefreshCw } from 'lucide-react';
import { AIService } from '@/lib/aiService';
import { toast } from '@/hooks/use-toast';

interface BackendStatusProps {
  onStatusChange?: (isConnected: boolean) => void;
}

const BackendStatus: React.FC<BackendStatusProps> = ({ onStatusChange }) => {
  const [isConnected, setIsConnected] = useState<boolean | null>(null);
  const [isChecking, setIsChecking] = useState(false);
  
  const aiService = AIService.getInstance();

  const checkBackendStatus = async () => {
    setIsChecking(true);
    try {
      const status = await aiService.checkBackendHealth();
      setIsConnected(status);
      if (onStatusChange) {
        onStatusChange(status);
      }
      
      if (status) {
        toast({
          title: "Backend Connected",
          description: "Python AI backend is running and ready!",
        });
      }
    } catch (error) {
      setIsConnected(false);
      if (onStatusChange) {
        onStatusChange(false);
      }
    } finally {
      setIsChecking(false);
    }
  };

  useEffect(() => {
    // Check status on mount
    checkBackendStatus();
    
    // Set up periodic health checks
    const interval = setInterval(checkBackendStatus, 30000); // Check every 30 seconds
    
    return () => clearInterval(interval);
  }, []);

  const getStatusColor = () => {
    if (isConnected === null) return 'bg-gray-500';
    return isConnected ? 'bg-green-500' : 'bg-red-500';
  };

  const getStatusText = () => {
    if (isConnected === null) return 'Checking...';
    return isConnected ? 'Backend Online' : 'Backend Offline';
  };

  const getDetailedStatus = () => {
    if (isConnected === null) {
      return 'Checking Python backend status...';
    }
    if (isConnected) {
      return 'Python AI backend is running at localhost:5000. All responses will be generated using the backend AI service.';
    }
    return 'Python backend is not available. Using fallback local responses. Start the backend with: python backend/app.py';
  };

  return (
    <TooltipProvider>
      <div className="flex items-center gap-2">
        <Tooltip>
          <TooltipTrigger asChild>
            <div className="flex items-center gap-2">
              <div className={`w-2 h-2 rounded-full ${getStatusColor()} ${isConnected ? 'animate-pulse' : ''}`} />
              <Badge 
                variant={isConnected ? 'default' : 'destructive'}
                className="text-xs px-2 py-1"
              >
                <div className="flex items-center gap-1">
                  {isConnected ? <Server className="h-3 w-3" /> : <ServerOff className="h-3 w-3" />}
                  {getStatusText()}
                </div>
              </Badge>
            </div>
          </TooltipTrigger>
          <TooltipContent className="max-w-sm">
            <p className="text-sm">{getDetailedStatus()}</p>
            {!isConnected && (
              <div className="mt-2 text-xs text-muted-foreground">
                <p>To start the backend:</p>
                <code className="block mt-1 p-1 bg-muted rounded">
                  cd backend && python app.py
                </code>
              </div>
            )}
          </TooltipContent>
        </Tooltip>
        
        <Button
          size="sm"
          variant="ghost"
          onClick={checkBackendStatus}
          disabled={isChecking}
          className="h-6 w-6 p-0"
        >
          <RefreshCw className={`h-3 w-3 ${isChecking ? 'animate-spin' : ''}`} />
        </Button>
      </div>
    </TooltipProvider>
  );
};

export default BackendStatus;