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
      id="blogs-content"
      className="py-20 md:py-28 lg:py-32 bg-background fade-in-section" // Increased padding
    >
      <div className="container max-w-6xl mx-auto px-4 md:px-6">
         <div className="text-center mb-14 md:mb-20"> {/* Increased margin */}
             <div className="flex items-center justify-center mb-4">
                 <Newspaper className="h-8 w-8 text-primary mr-3" />
                 <h2 className="text-3xl md:text-4xl font-semibold text-foreground">Latest Insights</h2> {/* Use foreground */}
             </div>
             <p className="text-lg text-muted-foreground max-w-2xl mx-auto">Stay informed with our latest articles, research, and perspectives.</p>
         </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10"> {/* Increased gap */}
          {blogPosts.map((post, index) => (
            <Card
              key={index}
              className="flex flex-col overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-300 border border-border/50 bg-card rounded-lg group" // Subtle border, standard shadow
            >
              <Link href={`/blog/${post.slug}`} className="block group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-t-lg" aria-label={`Read more about ${post.title}`}>
                <div className="relative h-56 w-full overflow-hidden"> {/* Slightly taller image */}
                  <Image
                      src={post.image}
                      alt={post.title}
                      data-ai-hint={post.dataAiHint}
                      layout="fill"
                      objectFit="cover"
                      className="transition-transform duration-300 group-hover:scale-105"
                  />
                  {/* Optional overlay for text contrast, less aggressive */}
                  {/* <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent"></div> */}
                </div>
              </Link>
              <CardHeader className="pt-5 pb-2 px-5">
                <CardDescription className="text-sm text-muted-foreground">{post.date}</CardDescription>
                <CardTitle className="text-lg font-semibold hover:text-primary transition-colors duration-200 line-clamp-2 mt-1"> {/* Slightly smaller title */}
                    <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                </CardTitle>
              </CardHeader>
              <CardContent className="flex-grow pt-1 pb-4 px-5"> {/* Adjusted padding */}
                <p className="text-base text-foreground/75 line-clamp-3 leading-relaxed">{post.excerpt}</p> {/* Relaxed leading */}
              </CardContent>
              <CardFooter className="pt-2 pb-5 px-5 mt-auto"> {/* Push footer down */}
                 <Button variant="link" asChild className="text-primary p-0 h-auto hover:text-primary/80 font-medium text-sm">
                    <Link href={`/blog/${post.slug}`}>
                        Read More <ArrowRight className="ml-1 h-4 w-4" />
                    </Link>
                 </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
         {/* Clear CTA Button */}
         <div className="text-center mt-16 md:mt-20">
            <Button variant="outline" size="lg" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-colors duration-300 px-8 py-3 text-base">
              Explore All Insights
            </Button>
         </div>
      </div>
    </section>
  );
}
