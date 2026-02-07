import Link from "next/link";

const posts = [
  {
    id: 1,
    date: "February 2, 2026",
    category: "Wellness",
    title: "Finding Peace in a Fast-Paced World",
    image: "https://images.squarespace-cdn.com/content/v1/65d10c6adcfabe1819ed4e07/166607b6-21a7-4e30-8c74-9c911c9f33fb/milles-studio-GU-Q4-SQFTg-unsplash.jpg"
  },
  {
    id: 2,
    date: "January 28, 2026",
    category: "Therapy",
    title: "The Importance of Setting Boundaries",
    image: "https://images.squarespace-cdn.com/content/v1/65d10c6adcfabe1819ed4e07/f53aed66-5bd9-43e0-b00b-3a3537fed68d/ori-song-LPbKfdQJS2E-unsplash.jpg"
  }
];

export default function BlogPage() {
  return (
    <main className="min-h-screen bg-cream">
      <div className="h-40"></div>

      <section className="py-24 px-[3.75vw] max-w-[1800px] mx-auto">
        <h1 className="text-olive-dark mb-24 preFade font-serif">Blog</h1>

        {/* 2-Column Blog Grid from Source Tweaks */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-[125px] gap-y-[80px]">
          {posts.map((post, i) => (
            <article key={post.id} className={`preFade delay-${(i + 1) * 100} group cursor-pointer`}>
              <div className="aspect-[3/2] overflow-hidden mb-8 bg-olive-dark/5">
                <img 
                  src={post.image} 
                  className="w-full h-full object-cover transition-transform duration-[2000ms] group-hover:scale-105" 
                  alt={post.title} 
                />
              </div>
              <div className="space-y-4">
                <p className="text-[10px] uppercase tracking-[0.2em] font-bold opacity-50">
                  {post.date} — {post.category}
                </p>
                <h2 className="text-3xl font-serif text-olive-dark group-hover:opacity-60 transition-opacity">
                  {post.title}
                </h2>
                <Link 
                  href={`/blog/${post.id}`} 
                  className="inline-block pt-4 text-[10px] uppercase tracking-[0.2em] font-bold border-b border-olive-dark pb-1"
                >
                  Read More
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}