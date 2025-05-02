import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Info } from 'lucide-react';

export function AboutSection() {
  return (
    <section
      id="about-content"
      className="py-20 md:py-28 lg:py-32 bg-background fade-in-section" // Increased padding
    >
      <div className="container max-w-6xl mx-auto px-4 md:px-6"> {/* Standard container padding */}
        {/* Use background secondary for subtle contrast */}
        <Card className="overflow-hidden shadow-lg border-none bg-secondary/50 rounded-lg backdrop-blur-sm"> {/* Removed explicit border, softer shadow, secondary bg */}
          <div className="grid md:grid-cols-2 gap-0 items-center">
             {/* Image - Ensure high quality */}
             <div className="relative h-80 md:h-[500px] w-full order-1 md:order-2"> {/* Increased height */}
                 <Image
                    src="https://picsum.photos/1000/800?random=5" // Higher resolution placeholder
                    alt="Team discussing ideas around a table in a bright office"
                    data-ai-hint="team meeting office collaboration discussion"
                    layout="fill"
                    objectFit="cover"
                    className="md:rounded-r-lg" // Match card rounding
                 />
            </div>
             {/* Text - Increase spacing */}
             <div className="p-8 md:p-12 lg:p-16 order-2 md:order-1"> {/* Increased padding */}
                <CardHeader className="p-0 mb-6">
                    <div className="flex items-center mb-3">
                         <Info className="h-8 w-8 text-primary mr-3" /> {/* Slightly smaller icon */}
                         <CardTitle className="text-3xl md:text-4xl font-semibold text-foreground">About Us</CardTitle> {/* Use foreground color */}
                    </div>
                </CardHeader>
                <CardContent className="p-0 space-y-5 text-foreground/80 text-base md:text-lg leading-relaxed"> {/* More line height */}
                  <p>
                    Corporate Compass is dedicated to providing top-tier solutions for modern businesses. Our mission is to navigate the complexities of the corporate world, guiding our clients towards sustainable success and fostering innovation.
                  </p>
                  <p>
                    Founded in 2015, we have consistently delivered excellence through our expert team and a client-focused approach. We believe in building strong, collaborative relationships and empowering growth.
                  </p>
                   <p>
                    Our core values—integrity, collaboration, and continuous improvement—ensure we remain adaptable and effective in a dynamic global market.
                  </p>
                </CardContent>
             </div>
          </div>
        </Card>
      </div>
    </section>
  );
}
