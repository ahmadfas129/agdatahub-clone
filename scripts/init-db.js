const Database = require('better-sqlite3');
const fs = require('fs');
const path = require('path');
const bcrypt = require('bcryptjs');

const dbDir = path.join(__dirname, '..', 'database');
const dbPath = path.join(dbDir, 'agdatahub.db');
const schemaPath = path.join(dbDir, 'schema.sql');

// Ensure database directory exists
if (!fs.existsSync(dbDir)) {
  fs.mkdirSync(dbDir, { recursive: true });
}

// Create/open database
const db = new Database(dbPath);

// Read and execute schema
const schema = fs.readFileSync(schemaPath, 'utf8');
db.exec(schema);

// Create default admin user
const hashedPassword = bcrypt.hashSync('admin123', 10);
const insertUser = db.prepare(`
  INSERT OR IGNORE INTO users (name, email, password) 
  VALUES (?, ?, ?)
`);

insertUser.run('Admin User', 'admin@agdatahub.eu', hashedPassword);

console.log('✅ Database initialized successfully!');
console.log('📍 Location:', dbPath);
console.log('👤 Default user: admin@agdatahub.eu');
console.log('🔑 Default password: admin123');

db.close();
