
"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { LifeBuoy, FileText, Shield, CircleDollarSign, Mail } from "lucide-react";
import Link from "next/link";

const supportLinks = [
  {
    title: "Terms and Conditions",
    description: "Read our terms of service.",
    icon: FileText,
    url: "https://merchant.razorpay.com/policy/RBczmJ8M0Wu0Hv/terms",
  },
  {
    title: "Privacy Policy",
    description: "Learn how we handle your data.",
    icon: Shield,
    url: "https://merchant.razorpay.com/policy/RBczmJ8M0Wu0Hv/privacy",
  },
  {
    title: "Cancellations & Refunds",
    description: "Our policy on refunds and cancellations.",
    icon: CircleDollarSign,
    url: "https://merchant.razorpay.com/policy/RBczmJ8M0Wu0Hv/refund",
  },
  {
    title: "Contact Us",
    description: "Get in touch with our team.",
    icon: Mail,
    url: "https://merchant.razorpay.com/policy/RBczmJ8M0Wu0Hv/contact_us",
  },
];

export default function SupportPage() {
  return (
    <div className="container mx-auto max-w-2xl">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline text-3xl flex items-center gap-2">
            <LifeBuoy className="h-8 w-8 text-primary" />
            Customer Support
          </CardTitle>
          <CardDescription>
            Find answers to your questions and read our policies.
          </CardDescription>
        </CardHeader>
        <CardContent className="grid grid-cols-1 gap-6">
          {supportLinks.map((link) => (
            <Card key={link.title}>
              <CardHeader className="flex flex-row items-center gap-4 space-y-0">
                <link.icon className="h-8 w-8 text-primary/80" />
                <div className="flex-1">
                  <CardTitle className="font-headline text-xl">{link.title}</CardTitle>
                  <CardDescription>{link.description}</CardDescription>
                </div>
                <Button asChild>
                  <Link href={link.url} target="_blank" rel="noopener noreferrer">
                    View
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
