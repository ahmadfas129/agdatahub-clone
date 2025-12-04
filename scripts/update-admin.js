const Database = require('better-sqlite3');
const bcrypt = require('bcryptjs');
const path = require('path');

const dbPath = path.join(__dirname, '..', 'database', 'agdatahub.db');
const db = new Database(dbPath);

// Update admin credentials
const newEmail = 'admin@ayushportal.com';
const newPassword = '@Abc123456';
const hashedPassword = bcrypt.hashSync(newPassword, 10);

// Check if admin exists with old email OR new email
const oldAdmin = db.prepare('SELECT * FROM users WHERE email = ?').get('admin@agdatahub.eu');
const newAdmin = db.prepare('SELECT * FROM users WHERE email = ?').get(newEmail);

if (newAdmin) {
  // Update existing admin with new email
  db.prepare('UPDATE users SET password = ?, isAdmin = 1 WHERE email = ?').run(hashedPassword, newEmail);
  console.log('✅ Admin credentials updated successfully!');
} else if (oldAdmin) {
  // Update old admin email and password
  db.prepare('UPDATE users SET email = ?, password = ?, isAdmin = 1 WHERE id = ?').run(newEmail, hashedPassword, oldAdmin.id);
  console.log('✅ Admin email and credentials updated successfully!');
} else {
  // Create new admin
  db.prepare('INSERT INTO users (name, email, password, isAdmin) VALUES (?, ?, ?, 1)').run('Admin User', newEmail, hashedPassword);
  console.log('✅ New admin user created successfully!');
}

// Also add isAdmin field to users table if it doesn't exist
try {
  db.prepare('ALTER TABLE users ADD COLUMN isAdmin INTEGER DEFAULT 0').run();
  console.log('✅ Added isAdmin column');
} catch (err) {
  // Column probably already exists
}

// Set admin flag
db.prepare('UPDATE users SET isAdmin = 1 WHERE email = ?').run(newEmail);

console.log('📧 Admin Email:', newEmail);
console.log('🔑 Admin Password:', newPassword);

db.close();
