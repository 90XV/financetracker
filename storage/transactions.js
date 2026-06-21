import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = 'finance_transactions';

// Load all transactions
export async function getTransactions() {
  try {
    const json = await AsyncStorage.getItem(STORAGE_KEY);
    return json ? JSON.parse(json) : [];
  } catch (error) {
    console.error('Failed to load transactions:', error);
    return [];
  }
}

// Save a new transaction
export async function saveTransaction(transaction) {
  try {
    const existing = await getTransactions();
    const updated = [transaction, ...existing]; // newest first
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch (error) {
    console.error('Failed to save transaction:', error);
  }
}

// Delete a transaction by ID
export async function deleteTransaction(id) {
  try {
    const existing = await getTransactions();
    const updated = existing.filter(t => t.id !== id);
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch (error) {
    console.error('Failed to delete transaction:', error);
  }
}