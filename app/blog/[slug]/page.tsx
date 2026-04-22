import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { blogPosts, getBlogPostBySlug } from '../../../lib/content';

type BlogPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: BlogPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    return {};
  }

  return {
    title: post.title,
    description: post.excerpt,
  };
}

export default async function BlogDetailPage({ params }: BlogPageProps) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    notFound();
  }

  return (
    <article className="mx-auto max-w-4xl space-y-8 py-10">
      <Link href="/blog" className="text-sm text-stone-400 transition hover:text-white">
        Back to journal
      </Link>
      <div className="space-y-4">
        <div className="flex flex-wrap gap-4 text-xs uppercase tracking-[0.3em] text-stone-500">
          <span>{post.publishedAt}</span>
          <span>{post.readingTime}</span>
        </div>
        <h1 className="font-serif text-5xl leading-tight text-white">{post.title}</h1>
        <p className="text-lg leading-8 text-stone-300">{post.excerpt}</p>
      </div>

      <div className="flex flex-wrap gap-2">
        {post.tags.map((tag) => (
          <span key={tag} className="rounded-full border border-white/10 px-3 py-1 text-xs uppercase tracking-[0.2em] text-stone-300">
            {tag}
          </span>
        ))}
      </div>

      <div className="space-y-6 text-base leading-8 text-stone-200">
        {post.content.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </article>
  );
}
