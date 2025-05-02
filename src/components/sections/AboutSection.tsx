import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Info } from 'lucide-react';

export function AboutSection() {
  return (
    <section
      id="about" // Updated ID to match header links
      className="fade-in-section bg-background" // Use theme background
      aria-labelledby="about-title"
    >
      <div className="text-center mb-16 md:mb-20 lg:mb-24">
         <h2 id="about-title" className="section-title">
           <Info className="inline-block h-8 w-8 text-primary mr-3 align-bottom" />
           About Us
         </h2>
         <p className="section-subtitle">
             Discover our mission, values, and the journey that defines Corporate Compass.
         </p>
      </div>

      <Card className="overflow-hidden shadow-lg border-none bg-card rounded-xl mx-auto max-w-6xl"> {/* Use card background, rounded-xl */}
        <div className="grid md:grid-cols-2 gap-0 items-center">
           {/* Image */}
           <div className="relative h-80 md:h-[550px] w-full order-1 md:order-2"> {/* Slightly increased height */}
               <Image
                  src="https://picsum.photos/1000/800?random=5" // Higher resolution placeholder
                  alt="Team discussing ideas around a table in a bright office"
                  data-ai-hint="team meeting office collaboration discussion"
                  layout="fill"
                  objectFit="cover"
                  className="md:rounded-r-xl" // Match card rounding
                  sizes="(max-width: 768px) 100vw, 50vw"
               />
          </div>
           {/* Text */}
           <div className="p-10 md:p-16 lg:p-20 order-2 md:order-1"> {/* Generous padding */}
              <CardContent className="p-0 space-y-6 text-foreground/90 text-base md:text-lg leading-relaxed"> {/* Increased spacing and contrast */}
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
    </section>
  );
}
