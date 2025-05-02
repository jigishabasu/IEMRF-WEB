import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Info } from 'lucide-react';

export function AboutSection() {
  return (
    <section
      id="about-content" // Use this ID for animation targeting in globals.css
      className="py-16 md:py-24 bg-background fade-in-section" // Ensure consistent padding and animation class
    >
      <div className="container max-w-6xl mx-auto"> {/* Use container for content centering */}
        {/* Enhanced card styling */}
        <Card className="overflow-hidden shadow-xl border border-border/50 hover:shadow-2xl transition-shadow duration-300 bg-card/95 backdrop-blur-sm rounded-xl">
          <div className="grid md:grid-cols-2 gap-0 items-center"> {/* Removed gap for seamless edge */}
             {/* Image */}
             <div className="relative h-80 md:h-full w-full order-1 md:order-2"> {/* Increased height */}
                 <Image
                    src="https://picsum.photos/800/600?random=5" // Larger image size
                    alt="Team discussing ideas around a table"
                    data-ai-hint="team meeting office collaboration"
                    layout="fill"
                    objectFit="cover"
                    className="md:rounded-r-xl" // Match card rounding
                 />
            </div>
             {/* Text */}
             <div className="p-8 md:p-12 order-2 md:order-1">
                <CardHeader className="p-0 mb-6">
                    <div className="flex items-center mb-3">
                         <Info className="h-9 w-9 text-primary mr-4" /> {/* Slightly larger icon */}
                         <CardTitle className="text-3xl md:text-4xl font-bold text-primary">About Us</CardTitle>
                    </div>
                </CardHeader>
                <CardContent className="p-0 space-y-5 text-foreground/80 text-base md:text-lg"> {/* Improved foreground color and text size */}
                  <p>
                    Corporate Compass is dedicated to providing top-tier solutions for modern businesses. Our mission is to navigate the complexities of the corporate world, guiding our clients towards success and innovation.
                  </p>
                  <p>
                    Founded in 2015, we have consistently delivered excellence through our expert team and client-focused approach. We believe in building strong relationships and fostering growth.
                  </p>
                   <p>
                    Our core values revolve around integrity, collaboration, and continuous improvement, ensuring we stay ahead in a dynamic market.
                  </p>
                </CardContent>
             </div>
          </div>
        </Card>
      </div>
    </section>
  );
}
