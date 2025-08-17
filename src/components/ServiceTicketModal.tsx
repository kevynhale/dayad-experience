import React from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';

type ServiceTicketModalProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function ServiceTicketModal({ open, onOpenChange }: ServiceTicketModalProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>New service ticket</DialogTitle>
        </DialogHeader>
        <div className="py-4 space-y-4">
          <p className="text-sm text-gray-600">Share any helpful details, and an admin from your organization will get back to you soon.</p>
          <div>
            <Label htmlFor="service">Service</Label>
            <Select defaultValue="select">
              <SelectTrigger id="service">
                <SelectValue placeholder="Select a service" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="select" disabled>Select a service</SelectItem>
                <SelectItem value="billing">Billing</SelectItem>
                <SelectItem value="technical">Technical Support</SelectItem>
                <SelectItem value="general">General Inquiry</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="category">Category</Label>
              <Input id="category" disabled />
            </div>
            <div>
              <Label htmlFor="priority">Priority</Label>
              <Input id="priority" disabled />
            </div>
          </div>
          <div>
            <Label htmlFor="subject">Subject*</Label>
            <Input id="subject" placeholder="Enter something" required />
            <p className="text-xs text-gray-500 mt-1">Required</p>
          </div>
          <div>
            <Label htmlFor="description">Description (Optional)</Label>
            <Textarea id="description" className="min-h-[80px]" maxLength={280} />
            <p className="text-xs text-gray-500 text-right mt-1">0/280</p>
          </div>
          <div>
            <Label htmlFor="needed-by">Needed by (optional)</Label>
            <Input id="needed-by" placeholder="DD/MM/YYYY" />
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
          <Button onClick={() => onOpenChange(false)}>Submit</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}