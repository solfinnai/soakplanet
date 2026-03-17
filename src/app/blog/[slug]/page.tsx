import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { blogPosts, getBlogPostById, getRelatedPosts } from '@/data/blog-posts';
import type { Metadata } from 'next';

interface BlogPostPageProps {
  params: { slug: string };
}

export async function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.id,
  }));
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const post = getBlogPostById(params.slug);
  
  if (!post) {
    return {
      title: 'Post Not Found | SoakPlanet Blog',
    };
  }

  return {
    title: `${post.title} | SoakPlanet Blog`,
    description: post.metaDescription,
    keywords: post.tags,
    openGraph: {
      title: post.title,
      description: post.metaDescription,
      type: 'article',
      publishedTime: post.publishDate,
      authors: [post.author],
      images: [
        {
          url: post.featuredImage,
          width: 800,
          height: 500,
          alt: post.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.metaDescription,
      images: [post.featuredImage],
    },
  };
}

function formatDate(dateString: string) {
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

function RelatedPostCard({ post }: { post: any }) {
  return (
    <article className="group">
      <Link href={`/blog/${post.id}`}>
        <div className="overflow-hidden rounded-lg bg-white shadow-sm ring-1 ring-slate-200/50 transition-all duration-200 hover:shadow-md hover:ring-slate-200">
          <div className="aspect-[16/9] overflow-hidden bg-slate-100">
            <Image
              src={post.featuredImage}
              alt={post.title}
              width={400}
              height={250}
              className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-105"
            />
          </div>
          <div className="p-4">
            <h3 className="mb-2 font-display text-lg font-semibold leading-tight text-slate-900 group-hover:text-[#1a6b5a]">
              {post.title}
            </h3>
            <div className="flex items-center gap-2 text-xs text-slate-500">
              <span>{post.readTime} min read</span>
              <span>•</span>
              <time>{formatDate(post.publishDate)}</time>
            </div>
          </div>
        </div>
      </Link>
    </article>
  );
}

function MarkdownContent({ content }: { content: string }) {
  // Simple markdown-to-HTML conversion for the content
  // This handles the basic markdown in our blog posts
  const htmlContent = content
    .replace(/^# (.+)$/gm, '<h1 class="text-4xl font-bold font-display text-slate-900 mb-6 mt-8">$1</h1>')
    .replace(/^## (.+)$/gm, '<h2 class="text-3xl font-semibold font-display text-slate-900 mb-4 mt-8">$1</h2>')
    .replace(/^### (.+)$/gm, '<h3 class="text-2xl font-semibold font-display text-slate-900 mb-3 mt-6">$1</h3>')
    .replace(/^#### (.+)$/gm, '<h4 class="text-xl font-semibold text-slate-900 mb-3 mt-6">$1</h4>')
    .replace(/^\*\*([^*]+)\*\*$/gm, '<p class="font-semibold text-slate-900 mb-4">$1</p>')
    .replace(/\*\*([^*]+)\*\*/g, '<strong class="font-semibold text-slate-900">$1</strong>')
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" class="text-[#1a6b5a] underline hover:text-[#145a4b] font-medium" target="_blank" rel="noopener noreferrer">$1</a>')
    .replace(/^- (.+)$/gm, '<li class="mb-2">$1</li>')
    .replace(/(<li[^>]*>.*?<\/li>)/gm, '<ul class="list-disc list-inside mb-6 space-y-2 text-slate-700">$1</ul>')
    .replace(/^([^<\n].*)$/gm, '<p class="text-slate-700 mb-4 leading-relaxed">$1</p>')
    .replace(/\n\s*\n/g, '\n')
    .trim();

  return (
    <div 
      className="prose prose-lg max-w-none"
      dangerouslySetInnerHTML={{ __html: htmlContent }}
    />
  );
}

export default function BlogPostPage({ params }: BlogPostPageProps) {
  const post = getBlogPostById(params.slug);

  if (!post) {
    notFound();
  }

  const relatedPosts = getRelatedPosts(post.id, 3);

  return (
    <div className="bg-white">
      {/* Back to Blog Link */}
      <div className="bg-[#faf7f2] px-4 py-4 sm:px-6">
        <div className="mx-auto max-w-4xl">
          <Link 
            href="/blog" 
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 transition hover:text-[#1a6b5a]"
          >
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to Blog
          </Link>
        </div>
      </div>

      {/* Article Header */}
      <article className="px-4 py-12 sm:px-6">
        <div className="mx-auto max-w-4xl">
          {/* Meta Information */}
          <div className="mb-8">
            <div className="mb-4 flex flex-wrap items-center gap-3">
              <span className="rounded-full bg-[#1a6b5a]/10 px-4 py-2 text-sm font-medium text-[#1a6b5a]">
                {post.category}
              </span>
              <span className="text-sm text-slate-500">{post.readTime} min read</span>
            </div>
            
            <h1 className="mb-6 font-display text-4xl font-bold leading-tight text-slate-900 sm:text-5xl">
              {post.title}
            </h1>
            
            <div className="flex flex-wrap items-center gap-4 text-sm text-slate-500">
              <span>By {post.author}</span>
              <span>•</span>
              <time>{formatDate(post.publishDate)}</time>
            </div>
          </div>

          {/* Featured Image */}
          <div className="mb-10 overflow-hidden rounded-2xl bg-slate-100">
            <Image
              src={post.featuredImage}
              alt={post.title}
              width={1200}
              height={600}
              className="h-auto w-full object-cover"
              priority
            />
          </div>

          {/* Article Content */}
          <div className="prose prose-lg mx-auto max-w-none">
            <MarkdownContent content={post.content} />
          </div>

          {/* Tags */}
          {post.tags.length > 0 && (
            <div className="mt-12 border-t border-slate-200 pt-8">
              <h4 className="mb-4 text-sm font-semibold text-slate-900">Tagged in:</h4>
              <div className="flex flex-wrap gap-2">
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-slate-200 px-3 py-1 text-xs font-medium text-slate-600"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </article>

      {/* Related Posts */}
      {relatedPosts.length > 0 && (
        <section className="bg-[#faf7f2] px-4 py-16 sm:px-6">
          <div className="mx-auto max-w-7xl">
            <div className="mb-8">
              <h2 className="font-display text-2xl font-semibold text-slate-900 sm:text-3xl">
                Related Stories
              </h2>
              <p className="mt-2 text-slate-600">More hot springs guides and tips</p>
            </div>
            
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {relatedPosts.map((relatedPost) => (
                <RelatedPostCard key={relatedPost.id} post={relatedPost} />
              ))}
            </div>
            
            <div className="mt-8 text-center">
              <Link
                href="/blog"
                className="inline-flex items-center gap-2 rounded-lg bg-[#1a6b5a] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#145a4b]"
              >
                View All Stories
                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </Link>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}