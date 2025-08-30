
"use client";

import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogFooter,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";

type GenderSelectionDialogProps = {
  isOpen: boolean;
  onSelectGender: (gender: "boy" | "girl") => void;
};

export function GenderSelectionDialog({
  isOpen,
  onSelectGender,
}: GenderSelectionDialogProps) {
  return (
    <AlertDialog open={isOpen}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>One last step!</AlertDialogTitle>
          <AlertDialogDescription>
            Please select your gender to help us personalize your experience.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter className="flex justify-center gap-4 sm:justify-center">
          <Button onClick={() => onSelectGender("boy")} size="lg">
            Boy
          </Button>
          <Button onClick={() => onSelectGender("girl")} size="lg">
            Girl
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
