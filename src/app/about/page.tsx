import { Shield, Users, Globe, Target } from 'lucide-react';

export default function AboutPage() {
  const values = [
    {
      icon: Shield,
      title: 'Data Sovereignty',
      description: 'Farmers maintain complete control over their data with transparent consent mechanisms.',
    },
    {
      icon: Users,
      title: 'Collaboration',
      description: 'Building bridges between farmers, cooperatives, and technology providers.',
    },
    {
      icon: Globe,
      title: 'Interoperability',
      description: 'Seamless data exchange across different platforms and systems.',
    },
    {
      icon: Target,
      title: 'Innovation',
      description: 'Driving agricultural innovation through secure data sharing.',
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="bg-gradient-to-br from-primary-50 to-secondary-50 py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold text-secondary-900 mb-6">
            About AgDataHub
          </h1>
          <p className="text-xl text-secondary-600 leading-relaxed">
            We are building Europe's leading agricultural data exchange platform, 
            empowering farmers with secure, sovereign data sharing capabilities.
          </p>
        </div>
      </section>

      {/* Mission */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-secondary-900 mb-6 text-center">Our Mission</h2>
          <p className="text-lg text-secondary-600 leading-relaxed mb-4">
            AgDataHub was created to address the growing need for secure, interoperable agricultural 
            data exchange across Europe. We believe that farmers should have complete control over 
            their data while benefiting from the insights and opportunities that data sharing enables.
          </p>
          <p className="text-lg text-secondary-600 leading-relaxed">
            Our platform enables seamless data exchange between farmers, cooperatives, advisors, 
            and service providers while ensuring full GDPR compliance and data sovereignty.
          </p>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 bg-secondary-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-secondary-900 mb-12 text-center">Our Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="bg-white rounded-xl p-6 text-center shadow-md hover:shadow-xl transition">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 rounded-full mb-4">
                  <value.icon className="w-8 h-8 text-primary-600" />
                </div>
                <h3 className="text-xl font-bold text-secondary-800 mb-3">{value.title}</h3>
                <p className="text-secondary-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-secondary-900 mb-6">Join Our Journey</h2>
          <p className="text-lg text-secondary-600 leading-relaxed mb-8">
            We're a team of agricultural technology experts, data scientists, and software engineers 
            dedicated to transforming how agricultural data is shared and utilized across Europe.
          </p>
          <a
            href="/contact"
            className="inline-flex items-center px-8 py-4 bg-primary-500 hover:bg-primary-600 text-white font-semibold rounded-lg transition"
          >
            Get in Touch
          </a>
        </div>
      </section>
    </div>
  );
}
