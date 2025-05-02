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
      <div className="text-center mb-12 md:mb-16 lg:mb-20"> {/* Reduced margin */}
           {/* Section Title (H2) */}
           <h2 id="contact-title" className="section-title font-semibold">
             <Mail className="inline-block h-7 w-7 md:h-8 md:w-8 text-primary mr-2 md:mr-3 align-bottom stroke-[1.5]" /> {/* Adjusted size/margin */}
             Get In Touch
           </h2>
            {/* Section Subtitle (Larger Body Text) */}
           <p className="section-subtitle max-w-4xl">
             Have questions, ideas, or partnership inquiries? We'd love to hear from you.
             Let's collaborate and drive innovation together.
           </p>
      </div>

      {/* Centered Form Card */}
      <Card className="max-w-xl lg:max-w-3xl mx-auto shadow-xl border border-border/50 bg-card rounded-xl overflow-hidden"> {/* Adjusted max-width */}
        <CardHeader className="p-6 md:p-8 lg:p-10 bg-muted/20 border-b"> {/* Adjusted padding */}
           {/* Form Title (H3) */}
          <CardTitle as="h3" className="text-xl md:text-2xl font-semibold text-foreground text-center">Send Us a Message</CardTitle> {/* Adjusted size */}
          <CardDescription className="text-center text-muted-foreground pt-2 text-sm md:text-base"> {/* Adjusted size */}
            Fill out the form below and we'll get back to you as soon as possible.
          </CardDescription>
        </CardHeader>
        <CardContent className="p-5 md:p-8 lg:p-10"> {/* Adjusted padding */}
          <form onSubmit={handleSubmit} className="space-y-5 md:space-y-6"> {/* Adjusted spacing */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6"> {/* Adjusted gap */}
              <div className="space-y-1.5 md:space-y-2"> {/* Adjusted spacing */}
                <Label htmlFor="name" className="font-medium text-foreground/90 text-sm md:text-base">Name</Label> {/* Adjusted size */}
                <Input id="name" placeholder="e.g., Jane Doe" required disabled={isSubmitting} className="bg-background/80 focus:border-primary focus:ring-primary/50 rounded-md text-sm md:text-base" /> {/* Adjusted size */}
              </div>
              <div className="space-y-1.5 md:space-y-2">
                <Label htmlFor="email" className="font-medium text-foreground/90 text-sm md:text-base">Email Address</Label>
                <Input id="email" type="email" placeholder="e.g., jane.doe@example.com" required disabled={isSubmitting} className="bg-background/80 focus:border-primary focus:ring-primary/50 rounded-md text-sm md:text-base" />
              </div>
            </div>
             <div className="space-y-1.5 md:space-y-2">
               <Label htmlFor="subject" className="font-medium text-foreground/90 text-sm md:text-base">Subject</Label>
               <Input id="subject" placeholder="e.g., Project Inquiry, Collaboration Proposal" required disabled={isSubmitting} className="bg-background/80 focus:border-primary focus:ring-primary/50 rounded-md text-sm md:text-base" />
             </div>
            <div className="space-y-1.5 md:space-y-2">
              <Label htmlFor="message" className="font-medium text-foreground/90 text-sm md:text-base">Your Message</Label>
              <Textarea id="message" placeholder="Please describe your inquiry in detail..." rows={4} required disabled={isSubmitting} className="bg-background/80 focus:border-primary focus:ring-primary/50 rounded-md text-sm md:text-base" /> {/* Reduced rows */}
            </div>
            <div className="text-center pt-3 md:pt-4"> {/* Adjusted padding */}
               {/* Submit Button */}
               <Button
                  type="submit"
                  size="lg" // Keep large size
                  className="w-full sm:w-auto px-10 py-2.5 md:px-12 md:py-3 text-base rounded-lg font-semibold transition-all duration-300 hover:scale-105 hover:shadow-lg bg-primary hover:bg-primary/90 text-primary-foreground active:scale-95" // Adjusted padding, added active state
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

// Removed declare module block
