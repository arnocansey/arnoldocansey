import Link from 'next/link';
import { SectionHeading } from '../../components/ui/SectionHeading';
import { blogPosts } from '../../lib/content';

export const metadata = {
  title: 'Journal',
  description: 'Short writing on product thinking, portfolio building, design systems, and practical interface work.',
};

export default function BlogPage() {
  return (
    <div className="space-y-10 py-10">
      <SectionHeading
        eyebrow="Journal"
        title="Notes on designing, building, and explaining the work."
        description="A lightweight dev journal for ideas, process notes, and lessons learned while building digital products."
      />

      <div className="grid gap-6">
        {blogPosts.map((post) => (
          <Link
            key={post.slug}
            href={`/blog/${post.slug}`}
            className="rounded-[2rem] border border-white/10 bg-white/5 p-8 transition hover:border-amber-300/30"
          >
            <div className="flex flex-wrap gap-4 text-xs uppercase tracking-[0.3em] text-stone-500">
              <span>{post.publishedAt}</span>
              <span>{post.readingTime}</span>
            </div>
            <h2 className="mt-4 font-serif text-3xl text-white">{post.title}</h2>
            <p className="mt-4 max-w-3xl text-sm leading-7 text-stone-300">{post.excerpt}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <span key={tag} className="rounded-full border border-white/10 px-3 py-1 text-xs uppercase tracking-[0.2em] text-stone-300">
                  {tag}
                </span>
              ))}
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
