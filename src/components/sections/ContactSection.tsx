"use client";

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Send, Loader2, Mail } from 'lucide-react'; // Minimalist icons
import { useState } from 'react';
import { cn } from '@/lib/utils';

export function ContactSection() {
   const { toast } = useToast();
   const [isSubmitting, setIsSubmitting] = useState(false);

   const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);

    // Simulate API call (replace with actual submission logic)
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));

      // console.log("Form submitted"); // Keep for debugging if needed

      toast({
        title: "Message Sent Successfully!",
        description: "Thank you for reaching out. We'll be in touch shortly.",
        variant: "default", // Use default (can be styled as 'success' via theme)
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
      className={cn("fade-in-section bg-gradient-to-b from-secondary/20 to-background")} // Very subtle gradient
      aria-labelledby="contact-title"
    >
      {/* Title and Subtitle Block */}
      <div className="text-center mb-16 md:mb-20 lg:mb-24">
           {/* Section Title (H2) */}
           <h2 id="contact-title" className="section-title font-semibold">
             <Mail className="inline-block h-8 w-8 text-primary mr-3 align-bottom stroke-[1.5]" /> {/* Minimalist Icon */}
             Get In Touch
           </h2>
            {/* Section Subtitle (Larger Body Text) */}
           <p className="section-subtitle max-w-4xl">
             Have questions, ideas, or partnership inquiries? We'd love to hear from you.
             Let's collaborate and drive innovation together.
           </p>
      </div>

      {/* Centered Form Card */}
      <Card className="max-w-3xl mx-auto shadow-xl border border-border/50 bg-card rounded-xl overflow-hidden">
        <CardHeader className="p-8 md:p-10 bg-muted/20 border-b"> {/* Minimal header background */}
           {/* Form Title (H3) */}
          <CardTitle as="h3" className="text-2xl font-semibold text-foreground text-center">Send Us a Message</CardTitle>
          <CardDescription className="text-center text-muted-foreground pt-2">
            Fill out the form below and we'll get back to you as soon as possible.
          </CardDescription>
        </CardHeader>
        <CardContent className="p-6 md:p-10">
          <form onSubmit={handleSubmit} className="space-y-6"> {/* Consistent spacing */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="name" className="font-medium text-foreground/90">Name</Label>
                <Input id="name" placeholder="e.g., Jane Doe" required disabled={isSubmitting} className="bg-background/80 focus:border-primary focus:ring-primary/50 rounded-md" /> {/* Adjusted background */}
              </div>
              <div className="space-y-2">
                <Label htmlFor="email" className="font-medium text-foreground/90">Email Address</Label>
                <Input id="email" type="email" placeholder="e.g., jane.doe@example.com" required disabled={isSubmitting} className="bg-background/80 focus:border-primary focus:ring-primary/50 rounded-md" />
              </div>
            </div>
             <div className="space-y-2">
               <Label htmlFor="subject" className="font-medium text-foreground/90">Subject</Label>
               <Input id="subject" placeholder="e.g., Project Inquiry, Collaboration Proposal" required disabled={isSubmitting} className="bg-background/80 focus:border-primary focus:ring-primary/50 rounded-md" />
             </div>
            <div className="space-y-2">
              <Label htmlFor="message" className="font-medium text-foreground/90">Your Message</Label>
              <Textarea id="message" placeholder="Please describe your inquiry in detail..." rows={5} required disabled={isSubmitting} className="bg-background/80 focus:border-primary focus:ring-primary/50 rounded-md" />
            </div>
            <div className="text-center pt-4">
               {/* Submit Button */}
               <Button
                  type="submit"
                  size="lg"
                  className="w-full sm:w-auto px-12 py-3 text-base rounded-lg font-semibold transition-all duration-300 hover:scale-105 hover:shadow-lg bg-primary hover:bg-primary/90 text-primary-foreground" // Enhanced hover effect
                  disabled={isSubmitting}
               >
                  {isSubmitting ? (
                       <Loader2 className="animate-spin mr-2 h-5 w-5" />
                  ) : <Send className="mr-2 h-5 w-5 stroke-[2]"/> } {/* Adjusted icon stroke */}
                  {isSubmitting ? 'Sending...' : 'Get in Touch'}
               </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </section>
  );
}

// Assuming CardTitle can accept an 'as' prop
declare module '@/components/ui/card' {
  interface CardTitleProps extends React.HTMLAttributes<HTMLDivElement> {
    as?: React.ElementType;
  }
}
