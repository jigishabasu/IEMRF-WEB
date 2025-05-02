"use client";

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Send, Loader2, Mail } from 'lucide-react'; // Use Loader2 for spinner, Mail icon
import { useState } from 'react';

export function ContactSection() {
   const { toast } = useToast();
   const [isSubmitting, setIsSubmitting] = useState(false);

   const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);

    // Simulate API call (replace with actual submission logic)
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));

      console.log("Form submitted"); // Keep for debugging if needed

      toast({
        title: "Message Sent Successfully!",
        description: "Thank you for reaching out. We'll be in touch shortly.",
        variant: "default", // Consider a 'success' variant in your theme
      });

      (event.target as HTMLFormElement).reset();
    } catch (error) {
        console.error("Form submission error:", error);
        toast({
          title: "Submission Failed",
          description: "Something went wrong. Please try again later.",
          variant: "destructive",
        });
    } finally {
      setIsSubmitting(false);
    }
  };


  return (
    <section
      id="contact"
      className="fade-in-section bg-gradient-to-b from-secondary/30 to-background" // Soft gradient background
      aria-labelledby="contact-title"
    >
      <div className="text-center mb-16 md:mb-20 lg:mb-24">
           <h2 id="contact-title" className="section-title">
             <Mail className="inline-block h-8 w-8 text-primary mr-3 align-bottom" /> {/* Updated Icon */}
             Get In Touch
           </h2>
           <p className="section-subtitle max-w-4xl"> {/* Slightly wider max-width */}
             Have questions, ideas, or partnership inquiries? We'd love to hear from you.
             Let's collaborate and drive innovation together.
           </p>
      </div>

      {/* Centered Form Card */}
      <Card className="max-w-3xl mx-auto shadow-xl border border-border/50 bg-card rounded-xl overflow-hidden">
        <CardHeader className="p-8 md:p-10 bg-muted/30 border-b"> {/* Subtle header background */}
          <CardTitle as="h3" className="text-2xl font-semibold text-foreground text-center">Send Us a Message</CardTitle> {/* H3 for form title */}
          <CardDescription className="text-center text-muted-foreground pt-2">
            Fill out the form below and we'll get back to you as soon as possible.
          </CardDescription>
        </CardHeader>
        <CardContent className="p-6 md:p-10">
          <form onSubmit={handleSubmit} className="space-y-6"> {/* Consistent spacing */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="name" className="font-medium text-foreground/90">Name</Label>
                <Input id="name" placeholder="e.g., Jane Doe" required disabled={isSubmitting} className="bg-background focus:border-primary focus:ring-primary/50 rounded-md" /> {/* Clearer focus, rounded */}
              </div>
              <div className="space-y-2">
                <Label htmlFor="email" className="font-medium text-foreground/90">Email Address</Label>
                <Input id="email" type="email" placeholder="e.g., jane.doe@example.com" required disabled={isSubmitting} className="bg-background focus:border-primary focus:ring-primary/50 rounded-md" />
              </div>
            </div>
             <div className="space-y-2">
               <Label htmlFor="subject" className="font-medium text-foreground/90">Subject</Label>
               <Input id="subject" placeholder="e.g., Project Inquiry, Collaboration Proposal" required disabled={isSubmitting} className="bg-background focus:border-primary focus:ring-primary/50 rounded-md" />
             </div>
            <div className="space-y-2">
              <Label htmlFor="message" className="font-medium text-foreground/90">Your Message</Label>
              <Textarea id="message" placeholder="Please describe your inquiry in detail..." rows={5} required disabled={isSubmitting} className="bg-background focus:border-primary focus:ring-primary/50 rounded-md" /> {/* Slightly fewer rows */}
            </div>
            <div className="text-center pt-4">
               {/* Changed button text */}
               <Button
                  type="submit"
                  size="lg"
                  className="w-full sm:w-auto px-12 py-3 text-base rounded-lg font-semibold transition-transform hover:scale-105" // Consistent size, added hover scale
                  disabled={isSubmitting}
               >
                  {isSubmitting ? (
                       <Loader2 className="animate-spin mr-2 h-5 w-5" /> // Use Loader2 icon
                  ) : <Send className="mr-2 h-5 w-5"/> } {/* Consistent icon size */}
                  {isSubmitting ? 'Sending...' : 'Get in Touch'}
               </Button>
            </div>
          </form>
        </CardContent>
      </Card>
      {/* Optional: Add a small section for direct contact info if not relying solely on footer */}
      {/* <div className="text-center mt-12 text-muted-foreground text-sm">
        <p>Or reach us directly at <a href="mailto:info@corporatecompass.com" className="text-primary hover:underline">info@corporatecompass.com</a> / <a href="tel:+11234567890" className="text-primary hover:underline">(123) 456-7890</a>.</p>
      </div> */}
    </section>
  );
}

// Assuming CardTitle can accept an 'as' prop or is a div by default.
// If CardTitle must be a specific element, wrap it or adjust accordingly.
declare module '@/components/ui/card' {
  interface CardTitleProps extends React.HTMLAttributes<HTMLDivElement> {
    as?: React.ElementType;
  }
}

