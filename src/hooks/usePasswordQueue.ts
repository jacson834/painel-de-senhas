import { useState, useCallback } from 'react';

interface PasswordEntry {
  id: string;
  password: string;
  location: string;
  timestamp: Date;
}

interface PasswordQueue {
  currentPassword: string;
  currentLocation: string;
  recentPasswords: PasswordEntry[];
  nextPasswordNumber: number;
}

export function usePasswordQueue() {
  const [queue, setQueue] = useState<PasswordQueue>({
    currentPassword: "0000",
    currentLocation: "Aguardando",
    recentPasswords: [],
    nextPasswordNumber: 1
  });

  const callNext = useCallback(() => {
    const newPassword = queue.nextPasswordNumber.toString().padStart(4, '0');
    const defaultLocation = "Guichê 1";
    
    setQueue(prev => ({
      ...prev,
      currentPassword: newPassword,
      currentLocation: defaultLocation,
      recentPasswords: [
        {
          id: Date.now().toString(),
          password: newPassword,
          location: defaultLocation,
          timestamp: new Date()
        },
        ...prev.recentPasswords.slice(0, 3) // Keep only last 4 entries
      ],
      nextPasswordNumber: prev.nextPasswordNumber + 1
    }));
  }, [queue.nextPasswordNumber]);

  const repeatCall = useCallback(() => {
    if (queue.currentPassword !== "0000") {
      // Just update timestamp for current password
      setQueue(prev => ({
        ...prev,
        recentPasswords: [
          {
            id: Date.now().toString(),
            password: prev.currentPassword,
            location: prev.currentLocation,
            timestamp: new Date()
          },
          ...prev.recentPasswords.slice(0, 3)
        ]
      }));
    }
  }, [queue.currentPassword, queue.currentLocation]);

  const manualCall = useCallback((password: string, location: string) => {
    setQueue(prev => ({
      ...prev,
      currentPassword: password,
      currentLocation: location,
      recentPasswords: [
        {
          id: Date.now().toString(),
          password,
          location,
          timestamp: new Date()
        },
        ...prev.recentPasswords.slice(0, 3)
      ]
    }));
  }, []);

  const resetQueue = useCallback(() => {
    setQueue({
      currentPassword: "0000",
      currentLocation: "Aguardando",
      recentPasswords: [],
      nextPasswordNumber: 1
    });
  }, []);

  return {
    queue,
    callNext,
    repeatCall,
    manualCall,
    resetQueue
  };
}