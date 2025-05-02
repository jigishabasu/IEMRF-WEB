import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Info } from 'lucide-react';

export function AboutSection() {
  return (
    // Add min-h-screen and flex properties for vertical centering
    <section
      id="about-content"
      className="py-16 md:py-24 bg-background fade-in-section min-h-screen flex flex-col justify-center"
    >
      <div className="container max-w-5xl mx-auto"> {/* Constrain width and center */}
        <Card className="overflow-hidden shadow-lg border-primary/20 backdrop-blur-sm bg-card/80"> {/* Optional: slight transparency */}
          <div className="grid md:grid-cols-2 gap-0 md:gap-8 items-center"> {/* Remove gap on mobile */}
             {/* Image first on mobile, second on desktop */}
             <div className="relative h-64 md:h-[500px] w-full order-1 md:order-2"> {/* Adjusted height */}
                 <Image
                    src="https://picsum.photos/600/500?random=5" // Adjusted height in URL
                    alt="Team discussing ideas around a table"
                    data-ai-hint="team meeting office"
                    layout="fill"
                    objectFit="cover"
                    className="md:rounded-r-lg"
                 />
            </div>
             {/* Text second on mobile, first on desktop */}
             <div className="p-6 md:p-10 order-2 md:order-1">
                <CardHeader className="p-0 mb-4">
                    <div className="flex items-center mb-2">
                         <Info className="h-8 w-8 text-primary mr-3" />
                         <CardTitle className="text-3xl font-bold text-primary">About Us</CardTitle>
                    </div>
                </CardHeader>
                <CardContent className="p-0 space-y-4 text-muted-foreground text-base"> {/* Slightly larger base text */}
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
