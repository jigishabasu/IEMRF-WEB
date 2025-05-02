"use client";

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Send } from 'lucide-react';
import { useState } from 'react'; // Import useState

export function ContactSection() {
   const { toast } = useToast();
   const [isSubmitting, setIsSubmitting] = useState(false); // Add submitting state

   const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true); // Set submitting state

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));

    console.log("Form submitted");

    // Display a success toast message
    toast({
      title: "Message Sent!",
      description: "Thank you for contacting us. We'll get back to you soon.",
      variant: "default",
    });

     // Reset the form
    (event.target as HTMLFormElement).reset();
    setIsSubmitting(false); // Reset submitting state
  };


  return (
    // Add min-h-screen and flex properties for vertical centering
    <section
      id="contact-content"
      className="py-16 md:py-24 bg-secondary fade-in-section min-h-screen flex flex-col justify-center"
    >
      <div className="container max-w-3xl mx-auto"> {/* Already constrained and centered */}
        <Card className="shadow-lg border-primary/10 bg-card"> {/* Ensure card background */}
          <CardHeader className="text-center">
             <div className="flex items-center justify-center mb-4">
                 <Send className="h-8 w-8 text-primary mr-3" />
                 <CardTitle className="text-3xl font-bold text-primary">Contact Us</CardTitle>
            </div>
            <CardDescription className="text-base"> {/* Base text size */}
              Have questions or want to discuss a project? Reach out to us!
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="name" className="font-medium">Name</Label>
                  <Input id="name" placeholder="Your Name" required disabled={isSubmitting} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email" className="font-medium">Email</Label>
                  <Input id="email" type="email" placeholder="your.email@example.com" required disabled={isSubmitting} />
                </div>
              </div>
               <div className="space-y-2">
                 <Label htmlFor="subject" className="font-medium">Subject</Label>
                 <Input id="subject" placeholder="Inquiry Subject" required disabled={isSubmitting} />
               </div>
              <div className="space-y-2">
                <Label htmlFor="message" className="font-medium">Message</Label>
                <Textarea id="message" placeholder="Your message..." rows={5} required disabled={isSubmitting} />
              </div>
              <div className="text-center pt-2"> {/* Added padding top */}
                 <Button
                    type="submit"
                    className="bg-accent hover:bg-accent/90 text-accent-foreground transition-colors w-full sm:w-auto px-8" // Make full width on small screens
                    disabled={isSubmitting} // Disable button while submitting
                 >
                    {isSubmitting ? 'Sending...' : 'Send Message'} {/* Show loading text */}
                    {!isSubmitting && <Send className="ml-2 h-4 w-4"/>}
                 </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
