import AsyncStorage from '@react-native-async-storage/async-storage';
import { config } from '../constants/config';

interface Event {
  event: string;
  timestamp: number;
  [key: string]: any;
}

const ANALYTICS_KEY = 'analytics';

export const trackEvent = async (eventName: string, metadata: Record<string, any> = {}) => {
  try {
    const eventsData = await AsyncStorage.getItem(ANALYTICS_KEY);
    const events: Event[] = eventsData ? JSON.parse(eventsData) : [];
    
    events.push({
      event: eventName,
      timestamp: Date.now(),
      ...metadata,
    });
    
    // Garder seulement les plus récents
    const recentEvents = events.slice(-config.MAX_ANALYTICS_EVENTS);
    await AsyncStorage.setItem(ANALYTICS_KEY, JSON.stringify(recentEvents));
  } catch (error) {
    console.error('Analytics error:', error);
  }
};

export const getAnalytics = async (): Promise<Event[]> => {
  try {
    const data = await AsyncStorage.getItem(ANALYTICS_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
};

export const clearAnalytics = async () => {
  try {
    await AsyncStorage.removeItem(ANALYTICS_KEY);
  } catch (error) {
    console.error('Clear analytics error:', error);
  }
};