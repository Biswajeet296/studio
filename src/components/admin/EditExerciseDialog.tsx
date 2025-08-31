
"use client";

import { useState, useEffect, useRef } from 'react';
import type { Exercise } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import Image from 'next/image';

type EditExerciseDialogProps = {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  exercise: Exercise;
  onSave: (updatedExercise: Exercise) => void;
};

export function EditExerciseDialog({ isOpen, onOpenChange, exercise, onSave }: EditExerciseDialogProps) {
  const [name, setName] = useState(exercise.name);
  const [description, setDescription] = useState(exercise.description);
  const [instructions, setInstructions] = useState(exercise.instructions.join('\n'));
  const [mediaFile, setMediaFile] = useState<File | null>(null);
  const [mediaPreview, setMediaPreview] = useState<string>(exercise.media.url);
  const [mediaType, setMediaType] = useState<'image' | 'video'>(exercise.media.type);
  const fileInputRef = useRef<HTMLInputElement>(null);


  useEffect(() => {
    if (isOpen) {
      setName(exercise.name);
      setDescription(exercise.description);
      setInstructions(exercise.instructions.join('\n'));
      setMediaFile(null);
      setMediaPreview(exercise.media.url);
      setMediaType(exercise.media.type);
    }
  }, [isOpen, exercise]);

  useEffect(() => {
    if (mediaFile) {
      const url = URL.createObjectURL(mediaFile);
      setMediaPreview(url);
      setMediaType(mediaFile.type.startsWith('image') ? 'image' : 'video');
      
      const revokeUrl = () => URL.revokeObjectURL(url);
      return revokeUrl;
    }
  }, [mediaFile]);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files[0]) {
      setMediaFile(event.target.files[0]);
    }
  };
  
  const handleSave = () => {
    const updatedExercise: Exercise = {
      ...exercise,
      name,
      description,
      instructions: instructions.split('\n').filter(line => line.trim() !== ''),
      media: {
        ...exercise.media,
        url: mediaPreview, // The preview URL (a blob URL) becomes the new source
        type: mediaType,
      }
    };
    onSave(updatedExercise);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Edit Exercise</DialogTitle>
          <DialogDescription>
            Make changes to the exercise details and media. Click save when you're done.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4 max-h-[70vh] overflow-y-auto pr-4">
            <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="name" className="text-right">Name</Label>
                <Input id="name" value={name} onChange={(e) => setName(e.target.value)} className="col-span-3" />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="description" className="text-right">Description</Label>
                <Textarea id="description" value={description} onChange={(e) => setDescription(e.target.value)} className="col-span-3" />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="instructions" className="text-right">Instructions</Label>
                <Textarea id="instructions" value={instructions} onChange={(e) => setInstructions(e.target.value)} className="col-span-3" rows={5} placeholder="One instruction per line" />
            </div>
            <div className="grid grid-cols-4 items-start gap-4">
                 <Label htmlFor="media" className="text-right pt-2">Media</Label>
                <div className="col-span-3">
                    <Button variant="outline" onClick={() => fileInputRef.current?.click()}>Change Media</Button>
                    <Input id="media" type="file" ref={fileInputRef} onChange={handleFileChange} accept="image/*,video/*" className="hidden"/>
                    {mediaPreview && (
                        <div className="relative aspect-video w-full rounded-lg overflow-hidden border mt-2">
                        {mediaType === 'image' ? (
                            <Image src={mediaPreview} alt="Media preview" fill className="object-cover"/>
                        ) : (
                            <video src={mediaPreview} controls autoPlay loop muted className="w-full h-full object-cover" />
                        )}
                        </div>
                    )}
                </div>
            </div>
        </div>
        <DialogFooter>
          <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
          <Button type="button" onClick={handleSave}>Save changes</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
