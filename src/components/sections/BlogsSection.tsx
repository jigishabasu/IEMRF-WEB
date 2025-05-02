import Image from 'next/image';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Newspaper, ArrowRight } from 'lucide-react'; // Minimalist icons
import Link from 'next/link';
import { cn } from '@/lib/utils';

const blogPosts = [
  {
    title: 'The Future of Corporate Strategy in a Digital World',
    date: 'October 26, 2023',
    excerpt: 'Exploring upcoming trends and how businesses can adapt for success in an increasingly digital landscape.',
    image: 'https://picsum.photos/600/400?grayscale&random=20', // Grayscale placeholder
    slug: 'future-corporate-strategy',
    dataAiHint: "business strategy future abstract technology grey",
  },
  {
    title: 'Unlocking Team Potential: Strategies for Productivity',
    date: 'October 15, 2023',
    excerpt: 'Discover practical tips and modern techniques to boost collaboration and efficiency within your teams.',
     image: 'https://picsum.photos/600/400?grayscale&random=21',
     slug: 'maximizing-team-productivity',
     dataAiHint: "teamwork productivity collaboration office grey",
  },
  {
    title: 'Building Resilience: Navigating Market Volatility',
    date: 'September 30, 2023',
    excerpt: 'Key insights and strategies for businesses to maintain stability and thrive during uncertain economic times.',
     image: 'https://picsum.photos/600/400?grayscale&random=22',
     slug: 'navigating-market-volatility',
     dataAiHint: "finance market chart analysis resilience grey",
  },
];

export function BlogsSection() {
  return (
    <section
      id="blogs"
      className={cn("fade-in-section bg-background")} // Use theme background
      aria-labelledby="blogs-title"
    >
       {/* Title and Subtitle Block */}
       <div className="text-center mb-16 md:mb-20 lg:mb-24">
            {/* Section Title (H2) */}
           <h2 id="blogs-title" className="section-title font-semibold">
             <Newspaper className="inline-block h-8 w-8 text-primary mr-3 align-bottom stroke-[1.5]" /> {/* Minimalist Icon */}
             Latest Insights
           </h2>
            {/* Section Subtitle (Larger Body Text) */}
           <p className="section-subtitle">Stay informed with our latest articles, research, and perspectives.</p>
       </div>
       {/* Blog Posts Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10 lg:gap-12"> {/* Generous gap for whitespace */}
        {blogPosts.map((post, index) => (
          <Card
            key={index}
            className={cn(
                "flex flex-col overflow-hidden shadow-lg transition-all duration-300 ease-in-out bg-card rounded-xl border border-border/50 group",
                "card-hover" // Apply card-hover utility
            )}
          >
            {/* Blog Image */}
            <Link href={`/blog/${post.slug}`} className="block group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-t-xl" aria-label={`Read more about ${post.title}`}>
              <div className="relative h-60 w-full overflow-hidden rounded-t-xl"> {/* Ensure image corners match card */}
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
            {/* Blog Text Content */}
            <CardHeader className="pt-6 pb-3 px-7"> {/* Increased padding */}
              <CardDescription className="text-sm text-muted-foreground mb-1">{post.date}</CardDescription>
              {/* Blog Title (H3) */}
              <CardTitle as="h3" className="text-lg lg:text-xl font-semibold hover:text-primary transition-colors duration-200 line-clamp-2 mt-1">
                  <Link href={`/blog/${post.slug}`}>{post.title}</Link>
              </CardTitle>
            </CardHeader>
            <CardContent className="flex-grow pt-1 pb-6 px-7"> {/* Increased padding */}
               {/* Body Text */}
              <p className="text-base text-muted-foreground line-clamp-3 leading-relaxed">{post.excerpt}</p>
            </CardContent>
            <CardFooter className="pt-2 pb-7 px-7 mt-auto"> {/* Push footer down, increased padding */}
               <Button variant="link" asChild className="text-primary p-0 h-auto hover:text-primary/80 font-semibold text-sm group/link">
                  <Link href={`/blog/${post.slug}`}>
                      Read More <ArrowRight className="ml-1.5 h-4 w-4 transition-transform duration-200 group-hover/link:translate-x-1 stroke-[2]" /> {/* Stroke width adjustment */}
                  </Link>
               </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
       {/* CTA Button */}
       <div className="text-center mt-16 md:mt-20 lg:mt-24">
          <Button variant="outline" size="lg" className="border-primary text-primary hover:bg-primary/10 hover:text-primary transition-colors duration-300 px-10 py-3 text-base rounded-lg font-semibold hover-scale">
            Explore All Insights
          </Button>
       </div>
    </section>
  );
}

// Assuming CardTitle can accept an 'as' prop
declare module '@/components/ui/card' {
  interface CardTitleProps extends React.HTMLAttributes<HTMLDivElement> {
    as?: React.ElementType;
  }
}
