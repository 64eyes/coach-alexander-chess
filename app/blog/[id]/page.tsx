import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { blogPosts } from "@/data/blogPosts";
import { ArrowLeft, Calendar, Tag, CheckCircle2, Download, Mail } from "lucide-react";

interface BlogPostPageProps {
  params: Promise<{ id: string }>;
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { id } = await params;
  const post = blogPosts.find((p) => p.id === id);

  if (!post) {
    notFound();
  }

  return (
    <main className="w-full bg-white py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-[var(--color-charcoal)] hover:text-[var(--color-gold)] transition-colors mb-8 font-medium"
        >
          <ArrowLeft className="w-5 h-5" />
          Back to Blog
        </Link>

        {/* 2-Column Layout */}
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
          {/* Left Column - Article Content (65%) */}
          <article className="lg:w-[65%]">
            {/* Article Header */}
            <header className="mb-8 pb-8 border-b border-gray-200">
              {/* Category */}
              <div className="mb-4">
                <span className="inline-flex items-center gap-2 bg-[var(--color-gold)] bg-opacity-20 text-[var(--color-charcoal)] px-4 py-2 rounded-full text-sm font-semibold">
                  <Tag className="w-4 h-4" />
                  {post.category}
                </span>
              </div>

              {/* Title */}
              <h1 className="text-4xl md:text-5xl font-bold text-[var(--color-charcoal)] mb-4 leading-tight">
                {post.title}
              </h1>

              {/* Date */}
              <div className="flex items-center text-gray-600">
                <Calendar className="w-5 h-5 mr-2" />
                <time dateTime={post.date}>
                  {new Date(post.date).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </time>
              </div>
            </header>

            {/* Article Content */}
            <div className="prose prose-lg max-w-none">
              <div className="text-gray-800 leading-relaxed space-y-6 text-lg">
                {post.content.split("\n\n").map((paragraph, index) => (
                  <p key={index} className="mb-6">
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
          </article>

          {/* Right Column - Sticky Sidebar (35%) */}
          <aside className="lg:w-[35%] lg:sticky lg:top-20 lg:self-start order-first lg:order-last">
            <div className="bg-gray-50 border border-gray-200 rounded-xl p-6 shadow-sm">
              {/* Professional Headshot */}
              <div className="flex justify-center mb-6">
                <div className="relative w-32 h-32 rounded-full overflow-hidden ring-4 ring-white shadow-lg">
                  <Image 
                    src="/images/profile.jpeg" 
                    alt="Coach Alexander Aina - Professional Chess Coach and National Arbiter" 
                    fill 
                    className="object-cover" 
                  />
                </div>
              </div>

              {/* Name & Title */}
              <div className="text-center mb-6">
                <h2 className="text-2xl font-bold text-[var(--color-charcoal)] mb-2">
                  Coach Alexander Aina
                </h2>
                <p className="text-lg font-semibold text-[var(--color-gold)]">
                  National Chess Arbiter
                </p>
              </div>

              {/* Credentials List */}
              <div className="mb-6 space-y-3">
                <div className="flex items-start">
                  <CheckCircle2 className="w-5 h-5 text-[var(--color-gold)] mr-3 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700 text-sm">Certified National Arbiter</span>
                </div>
                <div className="flex items-start">
                  <CheckCircle2 className="w-5 h-5 text-[var(--color-gold)] mr-3 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700 text-sm">Nigerian Chess Arbiters Association Financial Member</span>
                </div>
                <div className="flex items-start">
                  <CheckCircle2 className="w-5 h-5 text-[var(--color-gold)] mr-3 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700 text-sm">Youth Development Specialist</span>
                </div>
                <div className="flex items-start">
                  <CheckCircle2 className="w-5 h-5 text-[var(--color-gold)] mr-3 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700 text-sm">Organizer: Knights of Tomorrow</span>
                </div>
              </div>

              {/* UK & International Opportunities Badge */}
              <div className="mb-6 text-center">
                <div className="inline-block bg-[var(--color-gold)] bg-opacity-10 border border-[var(--color-gold)] border-opacity-30 rounded-lg px-4 py-2">
                  <p className="text-sm font-semibold text-[var(--color-charcoal)]">
                    Open for UK & International Opportunities
                  </p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-3">
                <Link
                  href="/contact"
                  className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-[var(--color-charcoal)] text-white rounded-lg font-semibold hover:bg-opacity-90 transition-all duration-200 shadow-md hover:shadow-lg"
                >
                  <Mail className="w-5 h-5" />
                  Contact for Coaching
                </Link>
                <Link
                  href="/resume"
                  className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-white text-[var(--color-charcoal)] border-2 border-[var(--color-charcoal)] rounded-lg font-semibold hover:bg-gray-50 transition-all duration-200"
                >
                  <Download className="w-5 h-5" />
                  Download Professional CV
                </Link>
              </div>
            </div>
          </aside>
        </div>

        {/* Footer - Back to Blog */}
        <div className="mt-16 pt-8 border-t border-gray-200">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-[var(--color-charcoal)] hover:text-[var(--color-gold)] transition-colors font-medium"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Blog
          </Link>
        </div>
      </div>
    </main>
  );
}
