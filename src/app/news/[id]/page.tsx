import { notFound } from 'next/navigation';
import Link from 'next/link';
import { Calendar, ArrowLeft, User } from 'lucide-react';
import { getNewsById } from '@/lib/db';

export default function NewsDetailPage({ params }: { params: { id: string } }) {
  const article = getNewsById(parseInt(params.id));

  if (!article) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Back Button */}
      <div className="bg-secondary-50 py-4">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/news"
            className="inline-flex items-center text-primary-500 hover:text-primary-600 font-semibold"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to News
          </Link>
        </div>
      </div>

      {/* Article */}
      <article className="py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Category Badge */}
          <div className="mb-4">
            <span className="inline-block px-3 py-1 bg-primary-500 text-white text-sm font-semibold rounded-full">
              {article.category}
            </span>
          </div>

          {/* Title */}
          <h1 className="text-4xl sm:text-5xl font-bold text-secondary-900 mb-6">
            {article.title}
          </h1>

          {/* Meta */}
          <div className="flex flex-wrap items-center gap-4 text-secondary-600 mb-8 pb-8 border-b border-secondary-200">
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              <span>{new Date(article.date).toLocaleDateString('en-US', { 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}</span>
            </div>
            <div className="flex items-center gap-2">
              <User className="w-4 h-4" />
              <span>{article.author}</span>
            </div>
          </div>

          {/* Image */}
          <div className="relative h-96 rounded-xl overflow-hidden mb-8">
            <img
              src={article.image}
              alt={article.title}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Content */}
          <div className="prose prose-lg max-w-none">
            <p className="text-xl text-secondary-700 font-semibold mb-6">
              {article.excerpt}
            </p>
            <div className="text-secondary-600 leading-relaxed space-y-4">
              {article.content.split('\n').map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="mt-12 p-8 bg-primary-50 rounded-xl">
            <h3 className="text-2xl font-bold text-secondary-900 mb-4">
              Ready to Get Started?
            </h3>
            <p className="text-secondary-600 mb-6">
              Join thousands of farmers already using AgDataHub for secure data exchange.
            </p>
            <Link
              href="/signup"
              className="inline-flex items-center px-6 py-3 bg-primary-500 hover:bg-primary-600 text-white font-semibold rounded-lg transition"
            >
              Sign Up Now
            </Link>
          </div>
        </div>
      </article>
    </div>
  );
}
