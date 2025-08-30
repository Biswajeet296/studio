
"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Music } from "lucide-react";
import Link from "next/link";

const musicServices = [
  {
    name: "Spotify",
    description: "Listen to millions of songs and podcasts.",
    icon: (
      <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-[#1DB954]">
        <title>Spotify</title>
        <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.922 17.51c-.202.32-.58.425-.89.23-.92-.54-2.085-1.125-3.565-1.935-1.48-.81-2.925-1.575-3.3-1.785-.375-.21-.525-.465-.525-.78s.15-.57.525-.78c.375-.21 1.815-.975 3.3-1.785s2.645-1.395 3.565-1.935c.31-.195.688-.09.89.23.202.32.09.688-.23.89l-.255.15c-1.02.6-2.25 1.215-3.81 2.055-1.56.84-2.865 1.545-3.12 1.695-.255.15-.3.225-.3.3s.045.15.3.3c.255.15 1.56.855 3.12 1.695 1.56.84 2.79 1.455 3.81 2.055l.255.15c.32.203.425.58.23.89zm-2.32-3.845c-.24.375-.705.495-1.08.255-1.02-.66-2.52-1.545-2.97-1.8-1.5-.9-1.425-1.005-1.425-1.32s.015-.42 1.425-1.32c.45-.255 1.95-1.14 2.97-1.8.375-.24.84-.12 1.08.255.24.375.12.84-.255 1.08l-.27.18c-.885.585-2.19 1.35-2.58 1.575-.39.225-.54.405-.54.6s.15.375.54.6c.39.225 1.695.99 2.58 1.575l.27.18c.375.24.495.705.255 1.08zm-2.07-4.11c-.285.45-.855.585-1.305.3-1.245-.765-2.4-1.35-2.73-1.53-.33-.18-.45-.375-.45-.6s.12-.42.45-.6c.33-.18 1.485-.765 2.73-1.53.45-.285 1.02-.15 1.305.3.285.45.15 1.02-.3 1.305l-.285.195c-.75.495-1.635.96-1.92 1.11-.285.15-.345.24-.345.315s.06.165.345.315c.285.15 1.17.615 1.92 1.11l.285.195c.45.285.585.855.3 1.305z"/>
      </svg>
    ),
    url: "https://open.spotify.com",
  },
  {
    name: "Apple Music",
    description: "All the ways you love music. All in one place.",
    icon: (
        <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-pink-500">
            <title>Apple Music</title>
            <path d="M17.42 6.13a3.85 3.85 0 00-3.23 1.84A3.82 3.82 0 0011 6.22a4 4 0 00-3.69 2.37c-1.07 2.5-0.2 5.63 1.42 7.52 1.1 1.29 2.3 2.01 3.28 2.01.99 0 1.25-.5 2.8-2.02 1.5-1.44 1.76-3.3 1.76-3.39a3.8 3.8 0 00-1.03-2.92 3.5 3.5 0 00-1.12-1.66zm-5.41.97a2.53 2.53 0 012.38 1.44 2.45 2.45 0 01-1.48 3.19 2.44 2.44 0 01-3.19-1.48 2.53 2.53 0 011.48-3.19 2.52 2.52 0 01.81-.16zM12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm0 22.14A10.14 10.14 0 1122.14 12 10.14 10.14 0 0112 22.14z"/>
        </svg>
    ),
    url: "https://music.apple.com",
  },
  {
    name: "YouTube Music",
    description: "A new music streaming service from YouTube.",
     icon: (
        <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-[#FF0000]">
            <title>YouTube Music</title>
            <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm0 22.14A10.14 10.14 0 1122.14 12 10.14 10.14 0 0112 22.14zM12 5.8a6.2 6.2 0 106.2 6.2A6.2 6.2 0 0012 5.8zm0 9.4a3.2 3.2 0 113.2-3.2 3.2 3.2 0 01-3.2 3.2zm0-5.4a2.2 2.2 0 102.2 2.2 2.2 2.2 0 00-2.2-2.2zM15.5 12a.5.5 0 01-.5.5h-2.5v2.5a.5.5 0 01-1 0V12.5H9a.5.5 0 010-1h2.5V9a.5.5 0 011 0v2.5h2.5a.5.5 0 01.5.5z"/>
        </svg>
    ),
    url: "https://music.youtube.com",
  },
];

export default function MusicPage() {
  return (
    <div className="container mx-auto max-w-2xl">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline text-3xl flex items-center gap-2">
            <Music className="h-8 w-8 text-primary" />
            Music Integrations
          </CardTitle>
          <CardDescription>
            Connect to your favorite music service to power your workouts.
          </CardDescription>
        </CardHeader>
        <CardContent className="grid grid-cols-1 gap-6">
          {musicServices.map((service) => (
            <Card key={service.name}>
              <CardHeader className="flex flex-row items-center gap-4 space-y-0">
                {service.icon}
                <div className="flex-1">
                  <CardTitle className="font-headline">{service.name}</CardTitle>
                  <CardDescription>{service.description}</CardDescription>
                </div>
                 <Button asChild>
                    <Link href={service.url} target="_blank" rel="noopener noreferrer">
                        Open
                    </Link>
                </Button>
              </CardHeader>
            </Card>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
