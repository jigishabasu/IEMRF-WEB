import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Info } from 'lucide-react';

export function AboutSection() {
  return (
    <section id="about" className="py-16 md:py-24 bg-background fade-in-section">
      <div className="container">
        <Card className="overflow-hidden shadow-lg border-primary border-opacity-20">
          <div className="grid md:grid-cols-2 gap-8 items-center">
             <div className="p-6 md:p-10">
                <CardHeader className="p-0 mb-4">
                    <div className="flex items-center mb-2">
                         <Info className="h-8 w-8 text-primary mr-3" />
                         <CardTitle className="text-3xl font-bold text-primary">About Us</CardTitle>
                    </div>
                </CardHeader>
                <CardContent className="p-0 space-y-4 text-muted-foreground">
                  <p>
                    Corporate Compass is dedicated to providing top-tier solutions for modern businesses. Our mission is to navigate the complexities of the corporate world, guiding our clients towards success and innovation.
                  </p>
                  <p>
                    Founded in [Year], we have consistently delivered excellence through our expert team and client-focused approach. We believe in building strong relationships and fostering growth.
                  </p>
                   <p>
                    Our core values revolve around integrity, collaboration, and continuous improvement, ensuring we stay ahead in a dynamic market.
                  </p>
                </CardContent>
             </div>
             <div className="relative h-64 md:h-full w-full">
                 <Image
                    src="https://picsum.photos/600/400?random=5"
                    alt="About Us Image"
                    layout="fill"
                    objectFit="cover"
                    className="md:rounded-r-lg"
                 />
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
}
