import Image from 'next/image';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Newspaper, ArrowRight } from 'lucide-react';

const blogPosts = [
  {
    title: 'The Future of Corporate Strategy',
    date: 'October 26, 2023',
    excerpt: 'Exploring upcoming trends and how businesses can adapt for success.',
    image: 'https://picsum.photos/400/250?random=20',
  },
  {
    title: 'Maximizing Team Productivity',
    date: 'October 15, 2023',
    excerpt: 'Tips and techniques to boost collaboration and efficiency in your team.',
     image: 'https://picsum.photos/400/250?random=21',
  },
  {
    title: 'Navigating Market Volatility',
    date: 'September 30, 2023',
    excerpt: 'Strategies for businesses to remain resilient during uncertain times.',
     image: 'https://picsum.photos/400/250?random=22',
  },
];

export function BlogsSection() {
  return (
    <section id="blogs" className="py-16 md:py-24 bg-background fade-in-section">
      <div className="container">
         <div className="flex items-center justify-center mb-12">
             <Newspaper className="h-8 w-8 text-primary mr-3" />
             <h2 className="text-3xl font-bold text-primary">Latest Insights</h2>
         </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {blogPosts.map((post, index) => (
            <Card key={index} className="flex flex-col overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300">
              <div className="relative h-48 w-full">
                <Image
                    src={post.image}
                    alt={post.title}
                    layout="fill"
                    objectFit="cover"
                />
              </div>
              <CardHeader>
                <CardTitle className="text-lg">{post.title}</CardTitle>
                <CardDescription className="text-xs text-muted-foreground">{post.date}</CardDescription>
              </CardHeader>
              <CardContent className="flex-grow">
                <p className="text-sm text-muted-foreground">{post.excerpt}</p>
              </CardContent>
              <CardFooter>
                 <Button variant="link" className="text-accent p-0 h-auto">
                    Read More <ArrowRight className="ml-2 h-4 w-4" />
                 </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
         <div className="text-center mt-12">
            <Button variant="outline" className="border-accent text-accent hover:bg-accent hover:text-accent-foreground">
              View All Posts
            </Button>
         </div>
      </div>
    </section>
  );
}
