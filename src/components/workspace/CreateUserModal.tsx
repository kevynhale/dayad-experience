import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { WorkspaceUser, WorkspaceUserRole } from '@/data/workspaceUsersModel';
import { Loader2 } from 'lucide-react';

type CreateUserModalProps = {
  isOpen: boolean;
  onClose: () => void;
  onSave: (newUser: Omit<WorkspaceUser, 'id' | 'status' | 'avatar'>) => void;
  loading?: boolean;
};

const ROLES: WorkspaceUserRole[] = ['Product', 'UX & Research', 'Training', 'Support', 'Sales', 'Admin'];

export function CreateUserModal({ isOpen, onClose, onSave, loading = false }: CreateUserModalProps) {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState<WorkspaceUserRole>('Support');

  const handleSave = () => {
    if (firstName && lastName && email) {
      onSave({ firstName, lastName, email, role });
      // Don't reset form here; let parent handle modal close and reset
    }
  };

  const isDisabled = loading;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Invite new user</DialogTitle>
        </DialogHeader>
        <div className="py-4 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="first-name">First Name</Label>
              <Input id="first-name" value={firstName} onChange={e => setFirstName(e.target.value)} disabled={isDisabled} />
            </div>
            <div>
              <Label htmlFor="last-name">Last Name</Label>
              <Input id="last-name" value={lastName} onChange={e => setLastName(e.target.value)} disabled={isDisabled} />
            </div>
          </div>
          <div>
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" value={email} onChange={e => setEmail(e.target.value)} disabled={isDisabled} />
          </div>
          <div>
            <Label htmlFor="role">Role</Label>
            <Select value={role} onValueChange={(value) => setRole(value as WorkspaceUserRole)} disabled={isDisabled}>
              <SelectTrigger id="role">
                <SelectValue placeholder="Select a role" />
              </SelectTrigger>
              <SelectContent>
                {ROLES.map(r => <SelectItem key={r} value={r}>{r}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={onClose} disabled={isDisabled}>Cancel</Button>
          <Button onClick={handleSave} disabled={isDisabled || !firstName || !lastName || !email}>
            {loading ? <><Loader2 className="w-4 h-4 mr-2 animate-spin" />Inviting...</> : 'Invite User'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}