import { Building2 } from 'lucide-react';

export default function PartnersSection() {
  const partners = [
    'European Commission',
    'Farm Management Systems',
    'AgriTech Innovators',
    'Cooperative Networks',
    'Agricultural Advisors',
    'Research Institutions',
  ];

  return (
    <section className="py-16 bg-white border-y border-secondary-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-2xl font-bold text-secondary-800 mb-4">
            Trusted by Leading Organizations
          </h2>
          <p className="text-secondary-600">
            Partnering with top agricultural organizations across Europe
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
          {partners.map((partner, index) => (
            <div
              key={index}
              className="flex flex-col items-center justify-center p-4 bg-secondary-50 rounded-lg hover:bg-secondary-100 transition group"
            >
              <Building2 className="w-8 h-8 text-secondary-400 mb-2 group-hover:text-primary-500 transition" />
              <span className="text-xs text-center text-secondary-600 font-medium">
                {partner}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
