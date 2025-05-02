import Image from 'next/image';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Newspaper, ArrowRight } from 'lucide-react';
import Link from 'next/link'; // Import Link

const blogPosts = [
  {
    title: 'The Future of Corporate Strategy',
    date: 'October 26, 2023',
    excerpt: 'Exploring upcoming trends and how businesses can adapt for success in a dynamic landscape.',
    image: 'https://picsum.photos/400/250?random=20',
    slug: 'future-corporate-strategy', // Example slug
    dataAiHint: "business strategy future abstract",
  },
  {
    title: 'Maximizing Team Productivity',
    date: 'October 15, 2023',
    excerpt: 'Discover practical tips and techniques to boost collaboration and efficiency within your team.',
     image: 'https://picsum.photos/400/250?random=21',
     slug: 'maximizing-team-productivity',
     dataAiHint: "teamwork productivity office",
  },
  {
    title: 'Navigating Market Volatility',
    date: 'September 30, 2023',
    excerpt: 'Key strategies for businesses to build resilience and thrive during uncertain economic times.',
     image: 'https://picsum.photos/400/250?random=22',
     slug: 'navigating-market-volatility',
     dataAiHint: "finance market chart analysis",
  },
];

export function BlogsSection() {
  return (
    <section
      id="blogs-content"
      className="py-16 md:py-24 bg-background fade-in-section"
    >
      <div className="container max-w-6xl mx-auto"> {/* Constrain width and center */}
         <div className="text-center mb-12 md:mb-16">
             <div className="flex items-center justify-center mb-3">
                 <Newspaper className="h-9 w-9 text-primary mr-3" /> {/* Larger Icon */}
                 <h2 className="text-3xl md:text-4xl font-bold text-primary">Latest Insights</h2>
             </div>
             <p className="text-lg text-muted-foreground max-w-2xl mx-auto">Stay informed with our latest articles and perspectives.</p>
         </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {blogPosts.map((post, index) => (
            <Card
              key={index}
              className="flex flex-col overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 border border-border/30 hover:border-primary/40 bg-card rounded-xl group hover-scale" // Added hover-scale, rounded-xl, border
            >
              <Link href={`/blog/${post.slug}`} className="block group"> {/* Wrap image in Link */}
                <div className="relative h-52 w-full overflow-hidden"> {/* Adjusted height */}
                  <Image
                      src={post.image}
                      alt={post.title}
                      data-ai-hint={post.dataAiHint} // Use specific hint
                      layout="fill"
                      objectFit="cover"
                      className="transition-transform duration-300 group-hover:scale-105" // Zoom effect on hover
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div> {/* Subtle overlay on hover */}
                </div>
              </Link>
              <CardHeader className="pt-5 pb-2 px-5"> {/* Adjusted padding */}
                <CardTitle className="text-xl font-semibold hover:text-primary transition-colors duration-200 line-clamp-2"> {/* Increased font weight */}
                    <Link href={`/blog/${post.slug}`}>{post.title}</Link> {/* Link the title */}
                </CardTitle>
                <CardDescription className="text-sm text-muted-foreground pt-1.5">{post.date}</CardDescription> {/* Adjusted padding */}
              </CardHeader>
              <CardContent className="flex-grow pt-0 pb-4 px-5"> {/* Adjusted padding */}
                <p className="text-base text-foreground/75 line-clamp-3">{post.excerpt}</p> {/* Increased size */}
              </CardContent>
              <CardFooter className="pt-2 pb-5 px-5"> {/* Adjusted padding */}
                 <Button variant="link" asChild className="text-accent p-0 h-auto hover:text-accent/80 font-medium">
                    <Link href={`/blog/${post.slug}`}>
                        Read More <ArrowRight className="ml-1.5 h-4 w-4" />
                    </Link>
                 </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
         <div className="text-center mt-12 md:mt-16">
            <Button variant="outline" size="lg" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-colors duration-300">
              View All Posts
            </Button>
         </div>
      </div>
    </section>
  );
}
