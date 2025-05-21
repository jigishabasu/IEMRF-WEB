"use client";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Send, Loader2, Mail, Phone, MapPin } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

export function ContactSection() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);

    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      toast({
        title: "Message Sent Successfully!",
        description: "Thank you for reaching out. We'll be in touch shortly.",
        variant: "default",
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
      className={cn(
        "fade-in-section bg-gradient-to-b from-secondary/20 to-background"
      )}
      aria-labelledby="contact-title"
    >
      <div className="text-center mb-12 md:mb-16 lg:mb-20">
        <h2 id="contact-title" className="section-title font-semibold">
          <Mail className="inline-block h-7 w-7 md:h-8 md:w-8 text-primary mr-2 md:mr-3 align-bottom stroke-[1.5]" />
          Get In Touch
        </h2>
        <p className="section-subtitle max-w-4xl">
          Have questions, ideas, or partnership inquiries? We&apos;d love to
          hear from you. Let&apos;s collaborate and drive innovation together.
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start max-w-6xl mx-auto">
        {/* Contact Information Card */}
        <Card className="shadow-xl border border-border/50 bg-card rounded-xl overflow-hidden">
          <CardHeader className="p-6 md:p-8 lg:p-10 bg-muted/20 border-b">
            <CardTitle
              as="h3"
              className="text-xl md:text-2xl font-semibold text-foreground text-center"
            >
              Contact Information
            </CardTitle>
            <CardDescription className="text-center text-muted-foreground pt-2 text-sm md:text-base">
              Reach out to us via the details below.
            </CardDescription>
          </CardHeader>
          <CardContent className="p-5 md:p-8 lg:p-10 space-y-6">
            <div className="flex items-start space-x-4">
              <MapPin className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
              <div>
                <h4 className="font-bold text-lg text-[#00143a] font-heading mb-1">
                  Main Office
                </h4>
                <address className="not-italic text-base text-[#334155] font-medium leading-relaxed">
                  Godrej Genesis Building, 15th Floor,
                  <br />
                  Unit No.1502, Sector-V,
                  <br />
                  Kolkata – 700 091, West Bengal, India.
                </address>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <MapPin className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
              <div>
                <h4 className="font-bold text-lg text-[#00143a] font-heading mb-1">
                  Address of Incorporation
                </h4>
                <address className="not-italic text-base text-[#334155] font-medium leading-relaxed">
                  IEM Research Foundation, SDF Building, G Floor,
                  <br />
                  Sect-V, Electronics Complex, Sech Bhawan, Saltlake,
                  <br />
                  North 24 Parganas – 700091, West Bengal, India.
                </address>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <Mail className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
              <div>
                <h4 className="font-bold text-lg text-[#00143a] font-heading mb-1">
                  Email Address
                </h4>
                <a
                  href="mailto:contact@iemrf.ai"
                  className="text-primary font-semibold hover:underline text-base"
                >
                  contact@iemresearch.com
                </a>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <Phone className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
              <div>
                <h4 className="font-bold text-lg text-[#00143a] font-heading mb-1">
                  Contact Number
                </h4>
                <a
                  href="tel:+918010700500"
                  className="text-primary font-semibold hover:underline text-base"
                >
                  +91-801 070 0500
                </a>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Contact Form Card */}
        <Card className="shadow-xl border border-border/50 bg-card rounded-xl overflow-hidden flex flex-col h-full">
          <CardHeader className="p-6 md:p-8 lg:p-10 bg-muted/20 border-b">
            <CardTitle
              as="h3"
              className="text-xl md:text-2xl font-semibold text-foreground text-center"
            >
              Send Us a Message
            </CardTitle>
            <CardDescription className="text-center text-muted-foreground pt-2 text-sm md:text-base">
              We value your feedback and inquiries.
            </CardDescription>
          </CardHeader>
          <CardContent className="p-5 md:p-8 lg:p-10 flex-1 flex flex-col justify-center">
            <form onSubmit={handleSubmit} className="space-y-5 md:space-y-3">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-3">
                <div className="space-y-1.5 md:space-y-2">
                  <Label
                    htmlFor="name"
                    className="font-medium text-foreground/90 text-sm md:text-base"
                  >
                    Name
                  </Label>
                  <Input
                    id="name"
                    required
                    disabled={isSubmitting}
                    className="bg-background/80 focus:border-primary focus:ring-primary/50 rounded-md text-sm md:text-base shadow-sm"
                  />
                </div>
                <div className="space-y-1.5 md:space-y-2">
                  <Label
                    htmlFor="email"
                    className="font-medium text-foreground/90 text-sm md:text-base"
                  >
                    Email Address
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    required
                    disabled={isSubmitting}
                    className="bg-background/80 focus:border-primary focus:ring-primary/50 rounded-md text-sm md:text-base shadow-sm"
                  />
                </div>
              </div>
              <div className="space-y-1.5 md:space-y-2">
                <Label
                  htmlFor="subject"
                  className="font-medium text-foreground/90 text-sm md:text-base"
                >
                  Subject
                </Label>
                <Input
                  id="subject"
                  placeholder="e.g., Project Inquiry, Collaboration Proposal"
                  required
                  disabled={isSubmitting}
                  className="bg-background/80 focus:border-primary focus:ring-primary/50 rounded-md text-sm md:text-base shadow-sm"
                />
              </div>
              <div className="space-y-1.5 md:space-y-2">
                <Label
                  htmlFor="message"
                  className="font-medium text-foreground/90 text-sm md:text-base"
                >
                  Your Message
                </Label>
                <Textarea
                  id="message"
                  placeholder="Please describe your inquiry in detail..."
                  rows={4}
                  required
                  disabled={isSubmitting}
                  className="bg-background/80 focus:border-primary focus:ring-primary/50 rounded-md text-sm md:text-base shadow-sm"
                />
              </div>
              <div className="text-center pt-3 md:pt-4">
                <Button
                  type="submit"
                  size="lg"
                  className="w-full sm:w-auto px-10 py-2.5 md:px-12 md:py-3 text-base rounded-lg font-semibold transition-all duration-300 hover:scale-105 hover:shadow-lg bg-primary hover:bg-primary/90 text-primary-foreground active:scale-95"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <Loader2 className="animate-spin mr-2 h-5 w-5" />
                  ) : (
                    <Send className="mr-2 h-5 w-5 stroke-[2]" />
                  )}
                  {isSubmitting ? "Sending..." : "Get in Touch"}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
