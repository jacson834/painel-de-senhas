import { useState } from "react";
import { PasswordDisplay } from "@/components/PasswordDisplay";
import { PasswordTable } from "@/components/PasswordTable";
import { VideoPlayer } from "@/components/VideoPlayer";
import { AdminPanel } from "@/components/AdminPanel";
import { KeyboardShortcuts } from "@/components/KeyboardShortcuts";
import { usePasswordQueue } from "@/hooks/usePasswordQueue";
import { useFullscreen } from "@/hooks/useFullscreen";
import { Button } from "@/components/ui/button";
import { Settings, Monitor, Users } from "lucide-react";

export function PasswordPanel() {
  const { queue, callNext, repeatCall, manualCall } = usePasswordQueue();
  const { isFullscreen, toggleFullscreen } = useFullscreen();
  const [welcomeMessage, setWelcomeMessage] = useState("Seja muito bem-vindo!");
  const [showAdmin, setShowAdmin] = useState(false);

  // Admin panel handlers
  const handleUpdateMessage = (message: string) => {
    setWelcomeMessage(message);
  };

  if (showAdmin) {
    return (
      <div className="min-h-screen bg-gradient-queue p-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-3xl font-bold text-queue-text">Sistema de Senhas - Administração</h1>
            <Button 
              variant="outline" 
              onClick={() => setShowAdmin(false)}
              className="hover:bg-primary/10"
            >
              <Monitor className="h-4 w-4" />
              Voltar ao Painel
            </Button>
          </div>
          
          <AdminPanel
            onCallNext={callNext}
            onRepeatCall={repeatCall}
            onUpdateMessage={handleUpdateMessage}
            onManualCall={manualCall}
            currentMessage={welcomeMessage}
            isFullscreen={isFullscreen}
            onToggleFullscreen={toggleFullscreen}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-queue">
      {/* Keyboard Shortcuts Handler */}
      <KeyboardShortcuts
        onCallNext={callNext}
        onRepeatCall={repeatCall}
        onToggleFullscreen={toggleFullscreen}
        onToggleAdmin={() => setShowAdmin(true)}
      />

      {/* Admin Toggle Button - Hidden in fullscreen */}
      {!isFullscreen && (
        <div className="fixed top-4 right-4 z-10">
          <Button 
            variant="admin" 
            onClick={() => setShowAdmin(true)}
            size="lg"
            className="shadow-lg"
          >
            <Settings className="h-5 w-5" />
            Administração
          </Button>
        </div>
      )}

      <div className={`grid grid-rows-[2fr_1fr] gap-4 p-4 h-screen ${isFullscreen ? 'fullscreen-hide-scroll' : ''}`}>
        {/* Top Section - Video and Recent Passwords */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 min-h-0">
          {/* Video Area - Left Side */}
          <div className="lg:col-span-2">
            <VideoPlayer />
          </div>

          {/* Recent Passwords Table - Right Side */}
          <div>
            <PasswordTable recentPasswords={queue.recentPasswords} />
          </div>
        </div>

        {/* Bottom Section - Current Password and Welcome Message */}
        <div className="space-y-4">
          <PasswordDisplay
            currentPassword={queue.currentPassword}
            location={queue.currentLocation}
            welcomeMessage={welcomeMessage}
          />
        </div>
      </div>

      {/* Quick Admin Controls - Bottom (Hidden in fullscreen) */}
      {!isFullscreen && (
        <div className="fixed bottom-4 left-4 flex gap-2 z-10">
          <Button 
            variant="admin" 
            onClick={callNext}
            size="lg"
            className="shadow-lg"
          >
            Próxima Senha
          </Button>
          <Button 
            variant="outline" 
            onClick={repeatCall}
            size="lg"
            className="shadow-lg hover:bg-accent/10"
          >
            Repetir
          </Button>
        </div>
      )}
    </div>
  );
}