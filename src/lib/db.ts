import Database from 'better-sqlite3';
import path from 'path';

const dbPath = path.join(process.cwd(), 'database', 'agdatahub.db');
const db = new Database(dbPath);

// Enable WAL mode for better concurrent access
db.pragma('journal_mode = WAL');

export default db;

// User types and queries
export interface User {
  id: number;
  name: string;
  email: string;
  password: string;
  createdAt: string;
  isAdmin?: number;
}

export interface NewsArticle {
  id: number;
  title: string;
  excerpt: string;
  content: string;
  image: string;
  date: string;
  category: string;
  author: string;
}

export interface Product {
  id: number;
  name: string;
  description: string;
  image: string;
  category: string;
  features: string;
}

// User queries
export const getUserByEmail = (email: string): User | undefined => {
  const stmt = db.prepare('SELECT * FROM users WHERE email = ?');
  return stmt.get(email) as User | undefined;
};

export const createUser = (name: string, email: string, hashedPassword: string): User => {
  const stmt = db.prepare('INSERT INTO users (name, email, password) VALUES (?, ?, ?)');
  const result = stmt.run(name, email, hashedPassword);
  return {
    id: result.lastInsertRowid as number,
    name,
    email,
    password: hashedPassword,
    createdAt: new Date().toISOString(),
  };
};

// News queries
export const getAllNews = (): NewsArticle[] => {
  const stmt = db.prepare('SELECT * FROM news ORDER BY date DESC');
  return stmt.all() as NewsArticle[];
};

export const getNewsById = (id: number): NewsArticle | undefined => {
  const stmt = db.prepare('SELECT * FROM news WHERE id = ?');
  return stmt.get(id) as NewsArticle | undefined;
};

export const getRecentNews = (limit: number = 3): NewsArticle[] => {
  const stmt = db.prepare('SELECT * FROM news ORDER BY date DESC LIMIT ?');
  return stmt.all(limit) as NewsArticle[];
};

// Product queries
export const getAllProducts = (): Product[] => {
  const stmt = db.prepare('SELECT * FROM products ORDER BY id');
  return stmt.all() as Product[];
};

export const getProductById = (id: number): Product | undefined => {
  const stmt = db.prepare('SELECT * FROM products WHERE id = ?');
  return stmt.get(id) as Product | undefined;
};
