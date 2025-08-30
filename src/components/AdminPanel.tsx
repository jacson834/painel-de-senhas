import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { 
  PhoneCall, 
  RotateCcw, 
  Settings, 
  Upload, 
  History,
  Play,
  Pause,
  Volume2,
  Maximize
} from "lucide-react";
import { useState } from "react";

interface AdminPanelProps {
  onCallNext: () => void;
  onRepeatCall: () => void;
  onUpdateMessage: (message: string) => void;
  onManualCall: (password: string, location: string) => void;
  currentMessage: string;
  isFullscreen: boolean;
  onToggleFullscreen: () => void;
}

export function AdminPanel({ 
  onCallNext, 
  onRepeatCall, 
  onUpdateMessage, 
  onManualCall,
  currentMessage,
  isFullscreen,
  onToggleFullscreen
}: AdminPanelProps) {
  const [manualPassword, setManualPassword] = useState("");
  const [manualLocation, setManualLocation] = useState("");
  const [newMessage, setNewMessage] = useState(currentMessage);

  const handleManualCall = () => {
    if (manualPassword && manualLocation) {
      onManualCall(manualPassword, manualLocation);
      setManualPassword("");
      setManualLocation("");
    }
  };

  const handleUpdateMessage = () => {
    onUpdateMessage(newMessage);
  };

  return (
    <Card className="bg-card shadow-card-custom">
      <div className="p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-primary">Painel de Controle</h2>
          <Button 
            variant="outline" 
            size="icon"
            onClick={onToggleFullscreen}
            className="hover:bg-primary/10"
          >
            <Maximize className="h-4 w-4" />
          </Button>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Controle de Chamadas */}
          <div className="space-y-4">
            <h3 className="font-semibold text-lg">Gerenciar Chamadas</h3>
            
            <div className="flex gap-2">
              <Button 
                variant="admin" 
                onClick={onCallNext}
                className="flex-1"
              >
                <PhoneCall className="h-4 w-4" />
                Chamar Próxima
              </Button>
              
              <Button 
                variant="outline" 
                onClick={onRepeatCall}
                className="hover:bg-accent/10"
              >
                <RotateCcw className="h-4 w-4" />
                Repetir
              </Button>
            </div>

            <div className="space-y-2">
              <Label htmlFor="manual-password">Chamada Manual</Label>
              <div className="flex gap-2">
                <Input
                  id="manual-password"
                  placeholder="Senha (ex: 0180)"
                  value={manualPassword}
                  onChange={(e) => setManualPassword(e.target.value)}
                  className="flex-1"
                />
                <Select value={manualLocation} onValueChange={setManualLocation}>
                  <SelectTrigger className="w-32">
                    <SelectValue placeholder="Guichê" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Guichê 1">Guichê 1</SelectItem>
                    <SelectItem value="Guichê 2">Guichê 2</SelectItem>
                    <SelectItem value="Guichê 3">Guichê 3</SelectItem>
                    <SelectItem value="Guichê 4">Guichê 4</SelectItem>
                    <SelectItem value="Guichê 5">Guichê 5</SelectItem>
                    <SelectItem value="Guichê 6">Guichê 6</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <Button 
                variant="success" 
                onClick={handleManualCall}
                className="w-full"
                disabled={!manualPassword || !manualLocation}
              >
                Chamar Manual
              </Button>
            </div>
          </div>

          {/* Configurações */}
          <div className="space-y-4">
            <h3 className="font-semibold text-lg">Personalização</h3>
            
            <div className="space-y-2">
              <Label htmlFor="welcome-message">Mensagem de Boas-vindas</Label>
              <Textarea
                id="welcome-message"
                placeholder="Digite sua mensagem personalizada"
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                className="min-h-[100px]"
              />
              <Button 
                variant="outline" 
                onClick={handleUpdateMessage}
                className="w-full hover:bg-primary/10"
              >
                <Settings className="h-4 w-4" />
                Atualizar Mensagem
              </Button>
            </div>

            <div className="space-y-2">
              <Label>Gerenciar Vídeos</Label>
              <Button 
                variant="outline" 
                className="w-full hover:bg-accent/10"
              >
                <Upload className="h-4 w-4" />
                Upload de Vídeos
              </Button>
            </div>
          </div>
        </div>

        {/* Histórico Rápido */}
        <div className="mt-6 pt-6 border-t">
          <Button 
            variant="ghost" 
            className="w-full hover:bg-muted/50"
          >
            <History className="h-4 w-4" />
            Ver Histórico Completo
          </Button>
        </div>
      </div>
    </Card>
  );
}