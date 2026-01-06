import { openDB, DBSchema, IDBPDatabase } from 'idb';

export interface Transaction {
  id?: number;
  amount: number;
  type: 'income' | 'expense';
  category: string;
  date: string;
  note: string;
}

export interface Moment {
  id?: number;
  imageData: string; // Base64 or Blob URL
  note: string;
  date: string;
  category?: string;
}

export interface UserSession {
  email: string;
  isLoggedIn: boolean;
}

export interface Category {
  id?: number;
  name: string;
  icon: string; // Icon name from lucide
  color: string;
  type: 'income' | 'expense';
}

interface MoneyTrackerDB extends DBSchema {
  transactions: {
    key: number;
    value: Transaction;
    indexes: { 'by-date': string };
  };
  moments: {
    key: number;
    value: Moment;
    indexes: { 'by-date': string };
  };
  categories: {
    key: number;
    value: Category;
  };
  user: {
    key: string;
    value: { email: string; isLoggedIn: boolean };
  };
}

const DB_NAME = 'money-tracker-db';
const DB_VERSION = 3; // Increased version

let dbPromise: Promise<IDBPDatabase<MoneyTrackerDB>> | null = null;

export const DEFAULT_CATEGORIES: Category[] = [
  { name: 'Food', icon: 'Utensils', color: '#f59e0b', type: 'expense' },
  { name: 'Shopping', icon: 'ShoppingBag', color: '#ec4899', type: 'expense' },
  { name: 'Transport', icon: 'Car', color: '#3b82f6', type: 'expense' },
  { name: 'Housing', icon: 'Home', color: '#8b5cf6', type: 'expense' },
  { name: 'Income', icon: 'CreditCard', color: '#10b981', type: 'income' },
];

export const getDB = () => {
  if (typeof window === 'undefined') return null;

  if (!dbPromise) {
    dbPromise = openDB<MoneyTrackerDB>(DB_NAME, DB_VERSION, {
      upgrade(db, oldVersion) {
        if (oldVersion < 1) {
          const transStore = db.createObjectStore('transactions', {
            keyPath: 'id',
            autoIncrement: true,
          });
          transStore.createIndex('by-date', 'date');
        }
        if (oldVersion < 2) {
          const momentStore = db.createObjectStore('moments', {
            keyPath: 'id',
            autoIncrement: true,
          });
          momentStore.createIndex('by-date', 'date');
          db.createObjectStore('user', { keyPath: 'email' });
        }
        if (oldVersion < 3) {
          db.createObjectStore('categories', {
            keyPath: 'id',
            autoIncrement: true,
          });
        }
      },
    });
  }
  return dbPromise;
};

// Transactions
export const addTransaction = async (transaction: Transaction) => {
  const db = await getDB();
  if (!db) return;
  return db.add('transactions', transaction);
};

export const updateTransaction = async (transaction: Transaction) => {
  const db = await getDB();
  if (!db || !transaction.id) return;
  return db.put('transactions', transaction);
};

export const getTransactions = async () => {
  const db = await getDB();
  if (!db) return [];
  return db.getAllFromIndex('transactions', 'by-date');
};

export const deleteTransaction = async (id: number) => {
  const db = await getDB();
  if (!db) return;
  return db.delete('transactions', id);
};

// Moments
export const addMoment = async (moment: Moment) => {
  const db = await getDB();
  if (!db) return;
  return db.add('moments', moment);
};

export const updateMoment = async (moment: Moment) => {
  const db = await getDB();
  if (!db || !moment.id) return;
  return db.put('moments', moment);
};

export const deleteMoment = async (id: number) => {
  const db = await getDB();
  if (!db) return;
  return db.delete('moments', id);
};

export const getMoments = async () => {
  const db = await getDB();
  if (!db) return [];
  return db.getAllFromIndex('moments', 'by-date');
};

// Categories
export const addCategory = async (category: Category) => {
  const db = await getDB();
  if (!db) return;
  return db.add('categories', category);
};

export const getCustomCategories = async () => {
  const db = await getDB();
  if (!db) return [];
  return db.getAll('categories');
};

// Summary
export const getSummary = async () => {
  const transactions = await getTransactions();
  const income = transactions
    .filter((t) => t.type === 'income')
    .reduce((acc, t) => acc + t.amount, 0);
  const expense = transactions
    .filter((t) => t.type === 'expense')
    .reduce((acc, t) => acc + t.amount, 0);

  return {
    income,
    expense,
    balance: income - expense,
  };
};

export const loginUser = async (email: string): Promise<UserSession | null> => {
  const db = await getDB();
  if (!db) return null;
  const user = { email, isLoggedIn: true };
  await db.put('user', user);
  return user;
};

export const getCurrentUser = async () => {
  const db = await getDB();
  if (!db) return null;
  const users = await db.getAll('user');
  return users.find(u => u.isLoggedIn) || null;
};

export const logoutUser = async () => {
  const db = await getDB();
  if (!db) return;
  const user = await getCurrentUser();
  if (user) {
    await db.put('user', { ...user, isLoggedIn: false });
  }
};
