
"use client";

import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";

type TransactionIdDialogProps = {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  onSubmit: (transactionId: string) => void;
};

export function TransactionIdDialog({
  isOpen,
  onOpenChange,
  onSubmit,
}: TransactionIdDialogProps) {
  const [transactionId, setTransactionId] = useState("");
  const { toast } = useToast();

  const handleSubmit = () => {
    if (!transactionId.trim()) {
      toast({
        variant: "destructive",
        title: "Invalid ID",
        description: "Please enter a valid transaction ID.",
      });
      return;
    }
    onSubmit(transactionId);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Verify Your Payment</DialogTitle>
          <DialogDescription>
            Please enter the official UPI transaction ID from your payment app to
            manually verify your premium membership.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-2 py-4">
          <Label htmlFor="transaction-id">UPI Transaction ID</Label>
          <Input
            id="transaction-id"
            value={transactionId}
            onChange={(e) => setTransactionId(e.target.value)}
            placeholder="e.g., T1234567890123456789"
          />
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={handleSubmit}>Verify Payment</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
