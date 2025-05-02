import Image from 'next/image';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Newspaper, ArrowRight } from 'lucide-react';
import Link from 'next/link';

const blogPosts = [
  {
    title: 'The Future of Corporate Strategy in a Digital World',
    date: 'October 26, 2023',
    excerpt: 'Exploring upcoming trends and how businesses can adapt for success in an increasingly digital landscape.',
    image: 'https://picsum.photos/600/400?random=20', // Higher res placeholder
    slug: 'future-corporate-strategy',
    dataAiHint: "business strategy future abstract technology",
  },
  {
    title: 'Unlocking Team Potential: Strategies for Productivity',
    date: 'October 15, 2023',
    excerpt: 'Discover practical tips and modern techniques to boost collaboration and efficiency within your teams.',
     image: 'https://picsum.photos/600/400?random=21',
     slug: 'maximizing-team-productivity',
     dataAiHint: "teamwork productivity collaboration office",
  },
  {
    title: 'Building Resilience: Navigating Market Volatility',
    date: 'September 30, 2023',
    excerpt: 'Key insights and strategies for businesses to maintain stability and thrive during uncertain economic times.',
     image: 'https://picsum.photos/600/400?random=22',
     slug: 'navigating-market-volatility',
     dataAiHint: "finance market chart analysis resilience",
  },
];

export function BlogsSection() {
  return (
    <section
      id="blogs" // Updated ID to match header links
      className="fade-in-section bg-background" // Use theme background
      aria-labelledby="blogs-title"
    >
       <div className="text-center mb-16 md:mb-20 lg:mb-24">
           <h2 id="blogs-title" className="section-title">
             <Newspaper className="inline-block h-8 w-8 text-primary mr-3 align-bottom" />
             Latest Insights
           </h2>
           <p className="section-subtitle">Stay informed with our latest articles, research, and perspectives.</p>
       </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10"> {/* Increased gap */}
        {blogPosts.map((post, index) => (
          <Card
            key={index}
            className="flex flex-col overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 ease-in-out hover:-translate-y-1 border border-border/50 bg-card rounded-xl group card-hover" // Applied card-hover, rounded-xl
          >
            <Link href={`/blog/${post.slug}`} className="block group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-t-xl" aria-label={`Read more about ${post.title}`}>
              <div className="relative h-60 w-full overflow-hidden"> {/* Standardized height */}
                <Image
                    src={post.image}
                    alt={post.title}
                    data-ai-hint={post.dataAiHint}
                    layout="fill"
                    objectFit="cover"
                    className="transition-transform duration-300 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
              </div>
            </Link>
            <CardHeader className="pt-6 pb-2 px-6"> {/* Consistent padding */}
              <CardDescription className="text-sm text-muted-foreground mb-1">{post.date}</CardDescription>
              {/* H3 for blog title */}
              <CardTitle as="h3" className="text-lg lg:text-xl font-semibold hover:text-primary transition-colors duration-200 line-clamp-2 mt-1">
                  <Link href={`/blog/${post.slug}`}>{post.title}</Link>
              </CardTitle>
            </CardHeader>
            <CardContent className="flex-grow pt-2 pb-5 px-6"> {/* Adjusted padding */}
              <p className="text-base text-foreground/80 line-clamp-3 leading-relaxed">{post.excerpt}</p> {/* Relaxed leading */}
            </CardContent>
            <CardFooter className="pt-2 pb-6 px-6 mt-auto"> {/* Push footer down, consistent padding */}
               <Button variant="link" asChild className="text-primary p-0 h-auto hover:text-primary/80 font-semibold text-sm group/link">
                  <Link href={`/blog/${post.slug}`}>
                      Read More <ArrowRight className="ml-1.5 h-4 w-4 transition-transform duration-200 group-hover/link:translate-x-1" />
                  </Link>
               </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
       {/* Clear CTA Button */}
       <div className="text-center mt-16 md:mt-20 lg:mt-24">
          <Button variant="outline" size="lg" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-colors duration-300 px-10 py-3 text-base rounded-lg font-semibold">
            Explore All Insights
          </Button>
       </div>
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
