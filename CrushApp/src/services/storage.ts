import AsyncStorage from '@react-native-async-storage/async-storage';
import { Analysis } from '../types';
import { config } from '../constants/config';

const HISTORY_KEY = 'analysisHistory';

export const saveAnalysis = async (analysis: Omit<Analysis, 'id' | 'timestamp'>) => {
  try {
    const history = await getHistory();
    const newAnalysis: Analysis = {
      ...analysis,
      id: generateId(),
      timestamp: Date.now(),
    };
    
    history.unshift(newAnalysis);
    
    // Limiter à MAX_HISTORY_ITEMS
    if (history.length > config.MAX_HISTORY_ITEMS) {
      history.splice(config.MAX_HISTORY_ITEMS);
    }
    
    await AsyncStorage.setItem(HISTORY_KEY, JSON.stringify(history));
  } catch (error) {
    console.error('Save analysis error:', error);
  }
};

export const getHistory = async (): Promise<Analysis[]> => {
  try {
    const data = await AsyncStorage.getItem(HISTORY_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
};

export const deleteAnalysis = async (id: string) => {
  try {
    const history = await getHistory();
    const filtered = history.filter(item => item.id !== id);
    await AsyncStorage.setItem(HISTORY_KEY, JSON.stringify(filtered));
  } catch (error) {
    console.error('Delete error:', error);
  }
};

export const clearHistory = async () => {
  try {
    await AsyncStorage.removeItem(HISTORY_KEY);
  } catch (error) {
    console.error('Clear history error:', error);
  }
};

export const getHasSeenOnboarding = async (): Promise<boolean> => {
  try {
    const value = await AsyncStorage.getItem('hasSeenOnboarding');
    return value === 'true';
  } catch {
    return false;
  }
};

export const setHasSeenOnboarding = async () => {
  try {
    await AsyncStorage.setItem('hasSeenOnboarding', 'true');
  } catch (error) {
    console.error('Set onboarding error:', error);
  }
};

const generateId = () => {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};