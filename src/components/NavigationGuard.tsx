import React, { useEffect, useRef } from 'react';
import { useNavigate, UNSAFE_NavigationContext } from 'react-router-dom';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';

type NavigationGuardProps = {
  when: boolean;
  onSave: () => void;
  onDiscard: () => void;
};

export function NavigationGuard({ when, onSave, onDiscard }: NavigationGuardProps) {
  const [open, setOpen] = React.useState(false);
  const [nextLocation, setNextLocation] = React.useState<string | null>(null);
  const unblockRef = useRef<any>(null);
  const navigate = useNavigate();
  // For react-router v6 navigation blocking
  // @ts-ignore
  const navigator = React.useContext(UNSAFE_NavigationContext)?.navigator;

  useEffect(() => {
    if (!when) {
      if (unblockRef.current) {
        unblockRef.current();
        unblockRef.current = null;
      }
      return;
    }
    if (!navigator || !navigator.block) return;
    unblockRef.current = navigator.block((tx: any) => {
      setNextLocation(tx.location.pathname + tx.location.search);
      setOpen(true);
      return false;
    });
    return () => {
      if (unblockRef.current) {
        unblockRef.current();
        unblockRef.current = null;
      }
    };
  }, [when, navigator]);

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
    setOpen(false);
    setNextLocation(null);
  };

  const handleDiscard = () => {
    setOpen(false);
    setNextLocation(null);
    onDiscard();
    if (nextLocation) {
      navigate(nextLocation, { replace: true });
    }
  };

  const handleSave = () => {
    setOpen(false);
    setNextLocation(null);
    onSave();
    if (nextLocation) {
      navigate(nextLocation, { replace: true });
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Unsaved changes</DialogTitle>
        </DialogHeader>
        <div className="py-2 text-base text-gray-700">
          You have unsaved changes. Are you sure you want to leave this page?
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={handleStay}>Stay</Button>
          <Button variant="outline" onClick={handleDiscard}>Discard</Button>
          <Button onClick={handleSave}>Save &amp; Leave</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}