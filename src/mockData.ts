import { Transaction } from './types';
import { subDays, format } from 'date-fns';

const CATEGORIES = {
  income: ['Salary', 'Freelance', 'Investments', 'Other'],
  expense: ['Food', 'Rent', 'Transport', 'Entertainment', 'Shopping', 'Utilities', 'Health'],
};

export const MOCK_TRANSACTIONS: Transaction[] = [
  {
    id: '1',
    date: format(subDays(new Date(), 0), 'yyyy-MM-dd'),
    amount: 2500,
    category: 'Salary',
    type: 'income',
    description: 'Monthly Salary',
  },
  {
    id: '2',
    date: format(subDays(new Date(), 1), 'yyyy-MM-dd'),
    amount: 120,
    category: 'Food',
    type: 'expense',
    description: 'Grocery Shopping',
  },
  {
    id: '3',
    date: format(subDays(new Date(), 2), 'yyyy-MM-dd'),
    amount: 45,
    category: 'Transport',
    type: 'expense',
    description: 'Uber Ride',
  },
  {
    id: '4',
    date: format(subDays(new Date(), 3), 'yyyy-MM-dd'),
    amount: 800,
    category: 'Rent',
    type: 'expense',
    description: 'Monthly Rent',
  },
  {
    id: '5',
    date: format(subDays(new Date(), 4), 'yyyy-MM-dd'),
    amount: 300,
    category: 'Freelance',
    type: 'income',
    description: 'Project Payment',
  },
  {
    id: '6',
    date: format(subDays(new Date(), 5), 'yyyy-MM-dd'),
    amount: 60,
    category: 'Entertainment',
    type: 'expense',
    description: 'Netflix & Spotify',
  },
  {
    id: '7',
    date: format(subDays(new Date(), 6), 'yyyy-MM-dd'),
    amount: 150,
    category: 'Shopping',
    type: 'expense',
    description: 'New Shoes',
  },
  {
    id: '8',
    date: format(subDays(new Date(), 7), 'yyyy-MM-dd'),
    amount: 90,
    category: 'Utilities',
    type: 'expense',
    description: 'Electricity Bill',
  },
  {
    id: '9',
    date: format(subDays(new Date(), 8), 'yyyy-MM-dd'),
    amount: 200,
    category: 'Investments',
    type: 'income',
    description: 'Stock Dividend',
  },
  {
    id: '10',
    date: format(subDays(new Date(), 9), 'yyyy-MM-dd'),
    amount: 50,
    category: 'Health',
    type: 'expense',
    description: 'Pharmacy',
  },
];
