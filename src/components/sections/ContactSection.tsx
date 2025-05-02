"use client";

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Send } from 'lucide-react';
import { useState } from 'react';

export function ContactSection() {
   const { toast } = useToast();
   const [isSubmitting, setIsSubmitting] = useState(false);

   const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);

    // Simulate API call (replace with actual submission logic)
    await new Promise(resolve => setTimeout(resolve, 1500));

    console.log("Form submitted"); // Keep for debugging if needed

    toast({
      title: "Message Sent Successfully!",
      description: "Thank you for reaching out. We'll be in touch shortly.",
      variant: "default", // Consider a 'success' variant in your theme
    });

    (event.target as HTMLFormElement).reset();
    setIsSubmitting(false);
  };


  return (
    <section
      id="contact-content"
      className="py-20 md:py-28 lg:py-32 bg-secondary/30 fade-in-section" // Consistent padding, light background
    >
      <div className="container max-w-3xl mx-auto px-4 md:px-6"> {/* Centered, medium width */}
        {/* Simplified Card */}
        <Card className="shadow-lg border border-border/50 bg-card rounded-lg overflow-hidden">
          <CardHeader className="text-center p-8 md:p-10 bg-muted/30 border-b"> {/* Subtle header background */}
             <div className="flex items-center justify-center mb-4">
                 <Send className="h-8 w-8 text-primary mr-3" />
                 <CardTitle className="text-3xl md:text-4xl font-semibold text-foreground">Get In Touch</CardTitle> {/* Use foreground */}
            </div>
            <CardDescription className="text-lg text-muted-foreground">
              Have questions or ideas? We'd love to hear from you.
            </CardDescription>
          </CardHeader>
          <CardContent className="p-6 md:p-10">
            <form onSubmit={handleSubmit} className="space-y-6"> {/* Consistent spacing */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-1.5">
                  <Label htmlFor="name" className="font-medium text-foreground/90">Name</Label>
                  <Input id="name" placeholder="e.g., Jane Doe" required disabled={isSubmitting} className="bg-background focus:border-primary" /> {/* Clearer focus */}
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="email" className="font-medium text-foreground/90">Email Address</Label>
                  <Input id="email" type="email" placeholder="e.g., jane.doe@example.com" required disabled={isSubmitting} className="bg-background focus:border-primary" />
                </div>
              </div>
               <div className="space-y-1.5">
                 <Label htmlFor="subject" className="font-medium text-foreground/90">Subject</Label>
                 <Input id="subject" placeholder="e.g., Project Inquiry" required disabled={isSubmitting} className="bg-background focus:border-primary" />
               </div>
              <div className="space-y-1.5">
                <Label htmlFor="message" className="font-medium text-foreground/90">Your Message</Label>
                <Textarea id="message" placeholder="Please describe your inquiry..." rows={5} required disabled={isSubmitting} className="bg-background focus:border-primary" /> {/* Slightly fewer rows */}
              </div>
              <div className="text-center pt-4">
                 {/* Standard Primary Button */}
                 <Button
                    type="submit"
                    size="lg"
                    className="w-full sm:w-auto px-10 py-3 text-base" // Consistent size
                    disabled={isSubmitting}
                 >
                    {isSubmitting ? (
                         <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-primary-foreground" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                         </svg>
                    ) : <Send className="mr-2 h-4 w-4"/> } {/* Smaller icon */}
                    {isSubmitting ? 'Sending...' : 'Send Message'}
                 </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
