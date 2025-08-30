import { useEffect } from 'react';

interface KeyboardShortcutsProps {
  onCallNext: () => void;
  onRepeatCall: () => void;
  onToggleFullscreen: () => void;
  onToggleAdmin: () => void;
}

export function KeyboardShortcuts({ 
  onCallNext, 
  onRepeatCall, 
  onToggleFullscreen, 
  onToggleAdmin 
}: KeyboardShortcutsProps) {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      // Ignore if user is typing in an input field
      if (event.target instanceof HTMLInputElement || event.target instanceof HTMLTextAreaElement) {
        return;
      }

      switch (event.key) {
        case 'n':
        case 'N':
          onCallNext();
          break;
        case 'r':
        case 'R':
          onRepeatCall();
          break;
        case 'F11':
          event.preventDefault();
          onToggleFullscreen();
          break;
        case 'a':
        case 'A':
          if (event.ctrlKey) {
            event.preventDefault();
            onToggleAdmin();
          }
          break;
        case 'Escape':
          // Exit fullscreen on escape
          if (document.fullscreenElement) {
            document.exitFullscreen();
          }
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onCallNext, onRepeatCall, onToggleFullscreen, onToggleAdmin]);

  return null; // This component doesn't render anything
}