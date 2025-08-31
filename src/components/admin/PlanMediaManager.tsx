
"use client";

import { useState, useEffect, useRef } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { defaultPlanMedia } from "@/lib/plan-media";
import Image from "next/image";
import { UploadCloud, Check } from "lucide-react";

export function PlanMediaManager() {
    const [planMedia, setPlanMedia] = useState<string[]>([]);
    const [isSaving, setIsSaving] = useState(false);
    const { toast } = useToast();
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [dayToUpdate, setDayToUpdate] = useState<number | null>(null);

    useEffect(() => {
        try {
            const storedMedia = localStorage.getItem('planMedia');
            setPlanMedia(storedMedia ? JSON.parse(storedMedia) : defaultPlanMedia);
        } catch (error) {
            console.error("Failed to load plan media, using defaults.", error);
            setPlanMedia(defaultPlanMedia);
        }
    }, []);

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        if (event.target.files && event.target.files[0] && dayToUpdate !== null) {
            const file = event.target.files[0];
            // To avoid localStorage quota issues, we'll use a placeholder service
            // that mimics an upload. In a real app, this would upload to a cloud service
            // and return a URL.
            const newUrl = `https://placehold.co/400x500/E3F2FD/4285F4?text=Day+${dayToUpdate}`;
            
            const newMedia = [...planMedia];
            newMedia[dayToUpdate - 1] = newUrl;
            setPlanMedia(newMedia);

            // Create a temporary object URL for immediate preview
             const tempPreviewUrl = URL.createObjectURL(file);
             const updatedPreview = [...planMedia];
             updatedPreview[dayToUpdate-1] = tempPreviewUrl;
             setPlanMedia(updatedPreview);
        }
        setDayToUpdate(null);
    };

    const handleUploadClick = (day: number) => {
        setDayToUpdate(day);
        fileInputRef.current?.click();
    };

    const handleSaveChanges = () => {
        setIsSaving(true);
        try {
            // Filter out any blob URLs before saving, as they are temporary
            const savableMedia = planMedia.map(url => {
                if (url.startsWith('blob:')) {
                    // Find the original URL or a default if it's a blob
                    const dayIndex = planMedia.indexOf(url);
                    return defaultPlanMedia[dayIndex] || `https://placehold.co/400x500/E3F2FD/4285F4?text=Day+${dayIndex+1}`;
                }
                return url;
            });

            localStorage.setItem('planMedia', JSON.stringify(savableMedia));
            toast({
                title: "Plan Media Saved!",
                description: "The images for the 30-day plan have been updated.",
            });
        } catch (error) {
            console.error("Failed to save plan media", error);
            toast({
                variant: "destructive",
                title: "Error",
                description: "Could not save the plan media. The data might be too large.",
            });
        } finally {
            setTimeout(() => setIsSaving(false), 1000);
        }
    };
    
    return (
        <Card>
            <CardHeader className="flex flex-row items-center justify-between">
                <div>
                    <CardTitle className="font-headline text-3xl">30-Day Plan Media Management</CardTitle>
                    <CardDescription>Customize the image for each day of the plan.</CardDescription>
                </div>
                <Button onClick={handleSaveChanges} disabled={isSaving}>
                    {isSaving ? <Check className="mr-2 h-4 w-4" /> : <UploadCloud className="mr-2 h-4 w-4" />}
                    {isSaving ? 'Saved' : 'Save Changes'}
                </Button>
            </CardHeader>
            <CardContent>
                <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleFileChange}
                    className="hidden"
                    accept="image/*"
                />
                <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-4">
                    {Array.from({ length: 30 }, (_, i) => i + 1).map(day => (
                        <div key={day} className="relative group aspect-square">
                            <Image
                                src={planMedia[day-1] || defaultPlanMedia[day-1]}
                                alt={`Day ${day}`}
                                fill
                                className="object-cover rounded-lg border"
                            />
                            <div 
                                className="absolute inset-0 bg-black/50 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer rounded-lg"
                                onClick={() => handleUploadClick(day)}
                            >
                                <p className="text-white font-bold text-lg">Day {day}</p>
                                <p className="text-white text-xs">Change</p>
                            </div>
                        </div>
                    ))}
                </div>
            </CardContent>
        </Card>
    );
}
