import Link from "next/link";
import { blogPosts } from "@/data/blogPosts";
import { Calendar, ArrowRight } from "lucide-react";

export default function Blog() {
  return (
    <main className="w-full">
      {/* Header Section */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-[var(--color-bg-light)] via-white to-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-[var(--color-charcoal)] mb-4">
            Coach Alexander Aina's Insights
          </h1>
          <p className="text-xl text-gray-700">
            Thoughts on strategy, education, and character building.
          </p>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            {blogPosts.map((post) => (
              <article
                key={post.id}
                className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-200"
              >
                {/* Thumbnail Image */}
                <div className="relative h-48 bg-gradient-to-br from-[var(--color-deep-green)] to-[var(--color-charcoal)]">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-32 h-32 bg-[var(--color-gold)] rounded-full flex items-center justify-center">
                      <Calendar className="w-16 h-16 text-white" />
                    </div>
                  </div>
                  {/* Category Tag */}
                  <div className="absolute top-4 left-4">
                    <span className="bg-[var(--color-gold)] text-[var(--color-charcoal)] px-3 py-1 rounded-full text-sm font-semibold">
                      {post.category}
                    </span>
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-6">
                  {/* Date */}
                  <div className="flex items-center text-sm text-gray-500 mb-3">
                    <Calendar className="w-4 h-4 mr-2" />
                    <time dateTime={post.date}>
                      {new Date(post.date).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })}
                    </time>
                  </div>

                  {/* Title */}
                  <h2 className="text-2xl font-bold text-[var(--color-charcoal)] mb-3">
                    {post.title}
                  </h2>

                  {/* Excerpt */}
                  <p className="text-gray-600 leading-relaxed mb-6">
                    {post.excerpt}
                  </p>

                  {/* Read More Button */}
                  <Link
                    href={`/blog/${post.id}`}
                    className="inline-flex items-center gap-2 px-6 py-3 bg-[var(--color-charcoal)] text-white rounded-lg font-semibold hover:bg-opacity-90 transition-all duration-200 group"
                  >
                    Read More
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

