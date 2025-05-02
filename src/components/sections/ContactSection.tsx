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
      variant: "default", // Or "success" if you add a success variant
    });

     // Reset the form
    (event.target as HTMLFormElement).reset();
    setIsSubmitting(false); // Reset submitting state
  };


  return (
    <section
      id="contact-content"
      className="py-16 md:py-24 bg-gradient-to-b from-secondary/30 to-background fade-in-section" // Gradient background
    >
      <div className="container max-w-4xl mx-auto"> {/* Adjusted max-width */}
        {/* Enhanced Card */}
        <Card className="shadow-xl border border-border/50 bg-card/95 backdrop-blur-sm rounded-xl overflow-hidden">
          <CardHeader className="text-center pt-8 pb-6 bg-gradient-to-b from-primary/5 to-transparent"> {/* Added gradient to header */}
             <div className="flex items-center justify-center mb-3">
                 <Send className="h-9 w-9 text-primary mr-3" /> {/* Larger Icon */}
                 <CardTitle className="text-3xl md:text-4xl font-bold text-primary">Contact Us</CardTitle>
            </div>
            <CardDescription className="text-lg text-muted-foreground"> {/* Increased size */}
              Have questions or want to discuss a project? Reach out to us!
            </CardDescription>
          </CardHeader>
          <CardContent className="p-6 md:p-10"> {/* Increased padding */}
            <form onSubmit={handleSubmit} className="space-y-8"> {/* Increased spacing */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="name" className="font-semibold text-foreground/80">Name</Label> {/* Adjusted style */}
                  <Input id="name" placeholder="Your Name" required disabled={isSubmitting} className="bg-background/50" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email" className="font-semibold text-foreground/80">Email</Label> {/* Adjusted style */}
                  <Input id="email" type="email" placeholder="your.email@example.com" required disabled={isSubmitting} className="bg-background/50" />
                </div>
              </div>
               <div className="space-y-2">
                 <Label htmlFor="subject" className="font-semibold text-foreground/80">Subject</Label> {/* Adjusted style */}
                 <Input id="subject" placeholder="Inquiry Subject" required disabled={isSubmitting} className="bg-background/50" />
               </div>
              <div className="space-y-2">
                <Label htmlFor="message" className="font-semibold text-foreground/80">Message</Label> {/* Adjusted style */}
                <Textarea id="message" placeholder="Your message..." rows={6} required disabled={isSubmitting} className="bg-background/50" /> {/* Increased rows */}
              </div>
              <div className="text-center pt-4"> {/* Added padding top */}
                 {/* Enhanced Button */}
                 <Button
                    type="submit"
                    size="lg" // Larger button
                    className="bg-gradient-to-r from-accent to-accent/80 hover:from-accent/80 hover:to-accent text-accent-foreground transition-all duration-300 w-full sm:w-auto px-10 shadow-md hover:shadow-lg transform hover:scale-105" // Gradient, shadow, transform
                    disabled={isSubmitting} // Disable button while submitting
                 >
                    {isSubmitting ? (
                         <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                         </svg>
                    ) : <Send className="mr-2 h-5 w-5"/> } {/* Icon before text */}
                    {isSubmitting ? 'Sending...' : 'Send Message'} {/* Show loading text */}
                 </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
