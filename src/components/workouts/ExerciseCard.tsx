import type { Exercise } from "@/lib/types";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import Image from "next/image";
import Link from "next/link";
import { titleToSlug } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

type ExerciseCardProps = {
  exercise: Exercise;
};

export function ExerciseCard({ exercise }: ExerciseCardProps) {
  return (
    <Card className="flex flex-col overflow-hidden transition-all hover:shadow-xl">
      <CardHeader>
        <CardTitle className="font-headline text-2xl">{exercise.name}</CardTitle>
        <CardDescription>{exercise.category}</CardDescription>
      </CardHeader>
      <CardContent className="flex-grow flex flex-col">
        {exercise.media.type === 'image' ? (
          <div className="relative aspect-video w-full mb-4 rounded-lg overflow-hidden">
            <Image
              src={exercise.media.url}
              alt={exercise.name}
              fill
              className="object-cover"
              data-ai-hint={exercise.media.aiHint}
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          </div>
        ) : (
          <video
            src={exercise.media.url}
            autoPlay
            loop
            muted
            playsInline
            className="aspect-video w-full mb-4 rounded-lg"
          />
        )}
        <p className="text-muted-foreground mb-4 text-sm flex-grow">{exercise.description}</p>
        <Accordion type="single" collapsible className="mb-4">
          <AccordionItem value="instructions">
            <AccordionTrigger>Instructions</AccordionTrigger>
            <AccordionContent>
              <ul className="list-decimal list-inside space-y-2">
                {exercise.instructions.map((step, index) => (
                  <li key={index}>{step}</li>
                ))}
              </ul>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
        
        <Button asChild className="mt-auto">
            <Link href={`/workouts/${titleToSlug(exercise.name)}`}>
                Start Workout <ArrowRight className="ml-2"/>
            </Link>
        </Button>
      </CardContent>
    </Card>
  );
}
