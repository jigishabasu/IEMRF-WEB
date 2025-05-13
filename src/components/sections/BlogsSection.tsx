import Image from "next/image";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Newspaper, ArrowRight } from "lucide-react"; // Minimalist icons
import Link from "next/link";
import { cn } from "@/lib/utils";

const blogPosts = [
  {
    title: "The Future of Corporate Strategy in a Digital World",
    date: "October 26, 2023",
    excerpt:
      "Exploring upcoming trends and how businesses can adapt for success in an increasingly digital landscape.",
    image: "https://picsum.photos/600/400?grayscale&random=20", // Grayscale placeholder
    slug: "future-corporate-strategy",
    dataAiHint: "business strategy future abstract technology grey",
  },
  {
    title: "Unlocking Team Potential: Strategies for Productivity",
    date: "October 15, 2023",
    excerpt:
      "Discover practical tips and modern techniques to boost collaboration and efficiency within your teams.",
    image: "https://picsum.photos/600/400?grayscale&random=21",
    slug: "maximizing-team-productivity",
    dataAiHint: "teamwork productivity collaboration office grey",
  },
  {
    title: "Building Resilience: Navigating Market Volatility",
    date: "September 30, 2023",
    excerpt:
      "Key insights and strategies for businesses to maintain stability and thrive during uncertain economic times.",
    image: "https://picsum.photos/600/400?grayscale&random=22",
    slug: "navigating-market-volatility",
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
      <div className="text-center mb-12 md:mb-16 lg:mb-20">
        {" "}
        {/* Reduced margin */}
        {/* Section Title (H2) */}
        <h2 id="blogs-title" className="section-title font-semibold">
          <Newspaper className="inline-block h-7 w-7 md:h-8 md:w-8 text-primary mr-2 md:mr-3 align-bottom stroke-[1.5]" />{" "}
          {/* Adjusted size/margin */}
          Latest Insights
        </h2>
        {/* Section Subtitle (Larger Body Text) */}
        <p className="section-subtitle">
          Stay informed with our latest articles, research, and perspectives.
        </p>
      </div>
      {/* Blog Posts Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 lg:gap-10">
        {" "}
        {/* Adjusted gap */}
        {blogPosts.map((post, index) => (
          <Card
            key={index}
            className={cn(
              "flex flex-col overflow-hidden shadow-lg transition-all duration-300 ease-in-out bg-card rounded-xl border border-border/50 group",
              "card-hover" // Apply card-hover utility
            )}
          >
            {/* Blog Image */}
            <Link
              href={`/blog/${post.slug}`}
              className="block group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-t-xl"
              aria-label={`Read more about ${post.title}`}
            >
              <div className="relative h-48 sm:h-52 md:h-60 w-full overflow-hidden rounded-t-xl">
                {" "}
                {/* Ensure image corners match card, adjust height */}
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
            <CardHeader className="pt-5 pb-2 px-5 md:pt-6 md:pb-3 md:px-7">
              {" "}
              {/* Adjusted padding */}
              <CardDescription className="text-xs md:text-sm text-muted-foreground mb-1">
                {post.date}
              </CardDescription>{" "}
              {/* Adjusted size */}
              {/* Blog Title (H3) */}
              <CardTitle
                as="h3"
                className="text-base md:text-lg lg:text-xl font-semibold hover:text-primary transition-colors duration-200 line-clamp-2 mt-1"
              >
                {" "}
                {/* Adjusted size */}
                <Link href={`/blog/${post.slug}`}>{post.title}</Link>
              </CardTitle>
            </CardHeader>
            <CardContent className="flex-grow pt-1 pb-5 px-5 md:pt-1 md:pb-6 md:px-7">
              {" "}
              {/* Adjusted padding */}
              {/* Body Text */}
              <p className="text-sm md:text-base text-muted-foreground line-clamp-3 leading-relaxed">
                {post.excerpt}
              </p>{" "}
              {/* Adjusted size */}
            </CardContent>
            <CardFooter className="pt-2 pb-6 px-5 md:pt-2 md:pb-7 md:px-7 mt-auto">
              {" "}
              {/* Adjusted padding */}
              <Button
                variant="link"
                asChild
                className="text-primary p-0 h-auto hover:text-primary/80 font-semibold text-xs md:text-sm group/link active:text-primary/60"
              >
                {/* Apply layout classes directly to Link, removed intermediate span */}
                <Link
                  href={`/blog/${post.slug}`}
                  className="inline-flex items-center"
                >
                  Read More{" "}
                  <ArrowRight className="ml-1 h-3.5 w-3.5 md:ml-1.5 md:h-4 md:w-4 transition-transform duration-200 group-hover/link:translate-x-1 stroke-[2]" />{" "}
                  {/* Adjusted size/margin */}
                </Link>
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
      {/* CTA Button */}
      <div className="text-center mt-12 md:mt-16 lg:mt-20">
        {" "}
        {/* Adjusted margin */}
        <Button
          variant="outline"
          size="lg"
          className="border-primary text-primary hover:bg-primary/10 hover:text-primary transition-colors duration-300 px-8 py-2.5 md:px-10 md:py-3 text-base rounded-lg font-semibold hover-scale active:scale-95"
        >
          {" "}
          {/* Adjusted padding, added active state */}
          Explore All Insights
        </Button>
      </div>
    </section>
  );
}

// Removed declare module block
