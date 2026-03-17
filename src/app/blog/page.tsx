import Link from 'next/link';
import Image from 'next/image';
import { blogPosts } from '@/data/blog-posts';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Blog — Hot Springs Tips, Guides & Adventures',
  description: 'Expert guides on hot springs across America. From hidden gems to beginner tips, discover the best soaking experiences and travel advice.',
  keywords: [
    'hot springs blog', 'hot springs guide', 'hot springs tips', 'thermal pools blog',
    'natural hot springs advice', 'soaking tips', 'hot springs travel', 'geothermal guides'
  ],
};

function formatDate(dateString: string) {
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

function BlogCard({ post }: { post: any }) {
  return (
    <article className="group cursor-pointer">
      <Link href={`/blog/${post.id}`}>
        <div className="overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-slate-200/50 transition-all duration-200 hover:shadow-md hover:ring-slate-200">
          <div className="aspect-[16/9] overflow-hidden bg-slate-100">
            <Image
              src={post.featuredImage}
              alt={post.title}
              width={800}
              height={500}
              className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-105"
            />
          </div>
          <div className="p-6">
            <div className="mb-3 flex items-center gap-3">
              <span className="rounded-full bg-[#1a6b5a]/10 px-3 py-1 text-xs font-medium text-[#1a6b5a]">
                {post.category}
              </span>
              <span className="text-xs text-slate-500">
                {post.readTime} min read
              </span>
            </div>
            <h3 className="mb-3 font-display text-xl font-semibold leading-tight text-slate-900 group-hover:text-[#1a6b5a]">
              {post.title}
            </h3>
            <p className="mb-4 text-sm leading-relaxed text-slate-600">
              {post.metaDescription}
            </p>
            <div className="flex items-center justify-between text-xs text-slate-500">
              <span>By {post.author}</span>
              <time>{formatDate(post.publishDate)}</time>
            </div>
          </div>
        </div>
      </Link>
    </article>
  );
}

export default function BlogPage() {
  // Sort posts by publish date (newest first)
  const sortedPosts = [...blogPosts].sort((a, b) => 
    new Date(b.publishDate).getTime() - new Date(a.publishDate).getTime()
  );

  const featuredPost = sortedPosts[0];
  const otherPosts = sortedPosts.slice(1);

  return (
    <div className="bg-gradient-to-b from-[#faf7f2] to-white">
      {/* Hero Section */}
      <section className="px-4 py-16 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <h1 className="font-display text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl md:text-6xl">
              Hot Springs{' '}
              <span className="bg-gradient-to-r from-[#1a6b5a] to-[#c4633e] bg-clip-text text-transparent">
                Adventures
              </span>
            </h1>
            <p className="mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-slate-600">
              Expert guides, hidden gems, and insider tips for discovering America's best hot springs. 
              From beginner advice to advanced soaking strategies.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Post */}
      <section className="px-4 pb-8 sm:px-6">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8">
            <h2 className="font-display text-2xl font-semibold text-slate-900 sm:text-3xl">
              Featured Story
            </h2>
          </div>
          
          <article className="group cursor-pointer">
            <Link href={`/blog/${featuredPost.id}`}>
              <div className="overflow-hidden rounded-2xl bg-white shadow-lg ring-1 ring-slate-200/50 transition-all duration-200 hover:shadow-xl hover:ring-slate-200 lg:grid lg:grid-cols-2 lg:items-center">
                <div className="aspect-[16/9] overflow-hidden bg-slate-100 lg:aspect-auto lg:h-full">
                  <Image
                    src={featuredPost.featuredImage}
                    alt={featuredPost.title}
                    width={800}
                    height={500}
                    className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-105"
                  />
                </div>
                <div className="p-8 lg:p-12">
                  <div className="mb-4 flex items-center gap-3">
                    <span className="rounded-full bg-[#1a6b5a]/10 px-4 py-2 text-sm font-medium text-[#1a6b5a]">
                      {featuredPost.category}
                    </span>
                    <span className="text-sm text-slate-500">
                      {featuredPost.readTime} min read
                    </span>
                  </div>
                  <h3 className="mb-4 font-display text-3xl font-bold leading-tight text-slate-900 group-hover:text-[#1a6b5a] lg:text-4xl">
                    {featuredPost.title}
                  </h3>
                  <p className="mb-6 text-lg leading-relaxed text-slate-600">
                    {featuredPost.metaDescription}
                  </p>
                  <div className="flex items-center gap-4 text-sm text-slate-500">
                    <span>By {featuredPost.author}</span>
                    <span>•</span>
                    <time>{formatDate(featuredPost.publishDate)}</time>
                  </div>
                </div>
              </div>
            </Link>
          </article>
        </div>
      </section>

      {/* All Posts Grid */}
      <section className="px-4 py-16 sm:px-6">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12">
            <h2 className="font-display text-2xl font-semibold text-slate-900 sm:text-3xl">
              All Stories
            </h2>
            <p className="mt-4 text-lg text-slate-600">
              Discover hot springs guides, tips, and hidden gems across America
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {otherPosts.map((post) => (
              <BlogCard key={post.id} post={post} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}