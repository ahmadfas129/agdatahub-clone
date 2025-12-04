import Link from 'next/link';
import { Calendar, ArrowRight } from 'lucide-react';
import { getRecentNews } from '@/lib/db';

export default function NewsSection() {
  const newsArticles = getRecentNews(3);

  return (
    <section className="py-20 bg-secondary-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-secondary-900 mb-4">
            Latest News & Updates
          </h2>
          <p className="text-lg text-secondary-600 max-w-2xl mx-auto">
            Stay informed about the latest developments in agricultural data exchange and platform updates.
          </p>
        </div>

        {/* News Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {newsArticles.map((article) => (
            <article
              key={article.id}
              className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300 group"
            >
              {/* Image */}
              <div className="relative h-48 bg-gradient-to-br from-primary-100 to-secondary-100 overflow-hidden">
                <img
                  src={article.image}
                  alt={article.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-4 left-4">
                  <span className="inline-block px-3 py-1 bg-primary-500 text-white text-xs font-semibold rounded-full">
                    {article.category}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-center gap-2 text-sm text-secondary-500 mb-3">
                  <Calendar className="w-4 h-4" />
                  <span>{new Date(article.date).toLocaleDateString('en-US', { 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric' 
                  })}</span>
                </div>

                <h3 className="text-xl font-bold text-secondary-800 mb-3 group-hover:text-primary-500 transition-colors">
                  {article.title}
                </h3>

                <p className="text-secondary-600 mb-4 line-clamp-3">
                  {article.excerpt}
                </p>

                <Link
                  href={`/news/${article.id}`}
                  className="inline-flex items-center text-primary-500 hover:text-primary-600 font-semibold group"
                >
                  Read more
                  <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </article>
          ))}
        </div>

        {/* View All Link */}
        <div className="text-center">
          <Link
            href="/news"
            className="inline-flex items-center px-6 py-3 bg-white hover:bg-secondary-100 text-secondary-700 font-semibold rounded-lg transition border-2 border-secondary-200"
          >
            View All News
            <ArrowRight className="ml-2 w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
