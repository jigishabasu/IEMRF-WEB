import Image from 'next/image';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Newspaper, ArrowRight } from 'lucide-react';
import Link from 'next/link'; // Import Link

const blogPosts = [
  {
    title: 'The Future of Corporate Strategy',
    date: 'October 26, 2023',
    excerpt: 'Exploring upcoming trends and how businesses can adapt for success.',
    image: 'https://picsum.photos/400/250?random=20',
    slug: 'future-corporate-strategy', // Example slug
  },
  {
    title: 'Maximizing Team Productivity',
    date: 'October 15, 2023',
    excerpt: 'Tips and techniques to boost collaboration and efficiency in your team.',
     image: 'https://picsum.photos/400/250?random=21',
     slug: 'maximizing-team-productivity',
  },
  {
    title: 'Navigating Market Volatility',
    date: 'September 30, 2023',
    excerpt: 'Strategies for businesses to remain resilient during uncertain times.',
     image: 'https://picsum.photos/400/250?random=22',
     slug: 'navigating-market-volatility',
  },
];

export function BlogsSection() {
  return (
    // Add min-h-screen and flex properties for vertical centering
    <section
      id="blogs-content"
      className="py-16 md:py-24 bg-background fade-in-section min-h-screen flex flex-col justify-center"
    >
      <div className="container max-w-5xl mx-auto"> {/* Constrain width and center */}
         <div className="flex items-center justify-center mb-12">
             <Newspaper className="h-8 w-8 text-primary mr-3" />
             <h2 className="text-3xl font-bold text-primary">Latest Insights</h2>
         </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {blogPosts.map((post, index) => (
            <Card key={index} className="flex flex-col overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300 border border-transparent hover:border-primary/30"> {/* Subtle border on hover */}
              <Link href={`/blog/${post.slug}`} className="block group"> {/* Wrap image in Link */}
                <div className="relative h-48 w-full overflow-hidden"> {/* Added overflow hidden */}
                  <Image
                      src={post.image}
                      alt={post.title}
                      data-ai-hint="business article abstract"
                      layout="fill"
                      objectFit="cover"
                      className="transition-transform duration-300 group-hover:scale-105" // Zoom effect on hover
                  />
                </div>
              </Link>
              <CardHeader className="pt-4 pb-2"> {/* Adjusted padding */}
                <CardTitle className="text-lg hover:text-primary transition-colors">
                    <Link href={`/blog/${post.slug}`}>{post.title}</Link> {/* Link the title */}
                </CardTitle>
                <CardDescription className="text-xs text-muted-foreground pt-1">{post.date}</CardDescription>
              </CardHeader>
              <CardContent className="flex-grow pt-0 pb-4"> {/* Adjusted padding */}
                <p className="text-sm text-muted-foreground">{post.excerpt}</p>
              </CardContent>
              <CardFooter className="pt-0 pb-4"> {/* Adjusted padding */}
                 <Button variant="link" asChild className="text-accent p-0 h-auto hover:text-accent/80">
                    <Link href={`/blog/${post.slug}`}>
                        Read More <ArrowRight className="ml-1.5 h-4 w-4" />
                    </Link>
                 </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
         <div className="text-center mt-12">
            <Button variant="outline" className="border-accent text-accent hover:bg-accent hover:text-accent-foreground transition-colors">
              View All Posts
            </Button>
         </div>
      </div>
    </section>
  );
}
