import React, { useState, useEffect, useContext, useRef } from 'react';
import { useNavigate, UNSAFE_NavigationContext as NavigationContext } from 'react-router-dom';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogDescription,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';

type NavigationGuardProps = {
  when: boolean;
  onSave: () => void;
  onDiscard: () => void;
};

export function NavigationGuard({ when, onSave, onDiscard }: NavigationGuardProps) {
  const [showPrompt, setShowPrompt] = useState(false);
  const [nextLocation, setNextLocation] = useState<any>(null);
  const navigate = useNavigate();
  // @ts-ignore
  const { navigator } = useContext(NavigationContext);
  const shouldBlockRef = useRef(when);

  useEffect(() => {
    shouldBlockRef.current = when;
  }, [when]);

  useEffect(() => {
    if (!navigator || !navigator.block) return;

    const unblock = navigator.block((tx: any) => {
      if (shouldBlockRef.current) {
        setNextLocation(tx);
        setShowPrompt(true);
        return false; // Block navigation
      }
      return true; // Allow navigation
    });

    return () => {
      unblock();
    };
  }, [navigator]);

  // Browser tab close/refresh
  useEffect(() => {
    if (!when) return;
    const handler = (e: BeforeUnloadEvent) => {
      e.preventDefault();
      e.returnValue = '';
      return '';
    };
    window.addEventListener('beforeunload', handler);
    return () => window.removeEventListener('beforeunload', handler);
  }, [when]);

  const handleStay = () => {
    setShowPrompt(false);
    setNextLocation(null);
  };

  const handleDiscard = () => {
    onDiscard();
    if (nextLocation) {
      nextLocation.retry();
    }
    setShowPrompt(false);
  };

  const handleSave = () => {
    onSave();
    if (nextLocation) {
      nextLocation.retry();
    }
    setShowPrompt(false);
  };

  return (
    <Dialog open={showPrompt} onOpenChange={setShowPrompt}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Unsaved changes</DialogTitle>
          <DialogDescription className="pt-2">
            You have unsaved changes. Are you sure you want to leave this page? Your changes will be lost if you don't save them.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button variant="outline" onClick={handleStay}>Stay</Button>
          <Button variant="outline" onClick={handleDiscard}>Discard & Leave</Button>
          <Button onClick={handleSave}>Save & Leave</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}