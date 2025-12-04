-- Users table for authentication
CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  password TEXT NOT NULL,
  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- News/Blog posts
CREATE TABLE IF NOT EXISTS news (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  excerpt TEXT NOT NULL,
  content TEXT NOT NULL,
  image TEXT,
  date DATETIME DEFAULT CURRENT_TIMESTAMP,
  category TEXT NOT NULL,
  author TEXT DEFAULT 'AgDataHub Team'
);

-- Products/Services
CREATE TABLE IF NOT EXISTS products (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  description TEXT NOT NULL,
  image TEXT,
  category TEXT NOT NULL,
  features TEXT
);

-- Insert sample news
INSERT INTO news (title, excerpt, content, image, category) VALUES 
('Agricultural Data Sharing Initiative Launched', 'New platform enables farmers to share data securely and efficiently across the EU agricultural sector.', 'The AgDataHub initiative represents a major step forward in agricultural data management. By providing a secure, standardized platform for data exchange, we enable farmers, cooperatives, and agribusinesses to make better decisions based on comprehensive data insights. The platform ensures data sovereignty while promoting interoperability across different systems.', 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=800', 'Innovation'),
('Data Sovereignty in Agriculture: A New Era', 'AgDataHub ensures farmers maintain control over their agricultural data while enabling valuable insights.', 'Data sovereignty is at the heart of our mission. Farmers generate valuable data through their daily operations, and they should maintain full control over how that data is used and shared. Our platform implements cutting-edge security measures and clear consent mechanisms to ensure that data owners always remain in control.', 'https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=800', 'Policy'),
('Partnership with European Farmers Cooperatives', 'Major agricultural cooperatives across Europe join AgDataHub to enhance data-driven farming.', 'We are proud to announce partnerships with leading agricultural cooperatives across Europe. These partnerships will help us better understand the needs of the farming community and ensure our platform delivers real value. Together, we are building the future of data-driven agriculture.', 'https://images.unsplash.com/photo-1592982537447-7440770cbfc9?w=800', 'Partnership'),
('Smart Farming Technologies Integration', 'AgDataHub now supports integration with major precision agriculture and IoT platforms.', 'The agricultural sector is rapidly adopting smart farming technologies. From IoT sensors to satellite imagery, modern farms generate vast amounts of data. Our platform now integrates with major precision agriculture platforms, making it easier than ever to consolidate and analyze your farming data in one place.', 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=800', 'Technology');

-- Insert sample products/services
INSERT INTO products (name, description, image, category, features) VALUES 
('Data Exchange Platform', 'Secure platform for sharing agricultural data between farmers, advisors, and service providers.', 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800', 'Platform', 'Secure data exchange,API connectivity,Real-time synchronization,GDPR compliant'),
('API Integration Services', 'Connect your farm management system with AgDataHub through our comprehensive API suite.', 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800', 'Services', 'RESTful API,Extensive documentation,Developer support,Sandbox environment'),
('Data Analytics Dashboard', 'Visualize and analyze your agricultural data with powerful business intelligence tools.', 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800', 'Analytics', 'Custom dashboards,Real-time analytics,Export capabilities,Multi-farm view'),
('Consent Management', 'Granular control over data sharing permissions with transparent consent mechanisms.', 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=800', 'Security', 'Granular permissions,Audit trails,Revocation options,Compliance reporting');
