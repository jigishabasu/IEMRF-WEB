"use client";

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Send } from 'lucide-react';

export function ContactSection() {
   const { toast } = useToast();

   const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    // Here you would typically handle form submission, e.g., send data to an API
    console.log("Form submitted");

    // Display a success toast message
    toast({
      title: "Message Sent!",
      description: "Thank you for contacting us. We'll get back to you soon.",
      variant: "default", // or "success" if you add a success variant
    });

     // Optionally reset the form
    (event.target as HTMLFormElement).reset();
  };


  return (
    <section id="contact" className="py-16 md:py-24 bg-secondary fade-in-section">
      <div className="container max-w-3xl mx-auto">
        <Card className="shadow-lg border-primary border-opacity-10">
          <CardHeader className="text-center">
             <div className="flex items-center justify-center mb-4">
                 <Send className="h-8 w-8 text-primary mr-3" />
                 <CardTitle className="text-3xl font-bold text-primary">Contact Us</CardTitle>
            </div>
            <CardDescription>
              Have questions or want to discuss a project? Reach out to us!
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="name">Name</Label>
                  <Input id="name" placeholder="Your Name" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" type="email" placeholder="your.email@example.com" required />
                </div>
              </div>
               <div className="space-y-2">
                 <Label htmlFor="subject">Subject</Label>
                 <Input id="subject" placeholder="Inquiry Subject" required />
               </div>
              <div className="space-y-2">
                <Label htmlFor="message">Message</Label>
                <Textarea id="message" placeholder="Your message..." rows={5} required />
              </div>
              <div className="text-center">
                 <Button type="submit" className="bg-accent hover:bg-accent/90 text-accent-foreground">
                    Send Message
                    <Send className="ml-2 h-4 w-4"/>
                 </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
