export const config = {
  // API Configuration
  API_URL: 'https://crush-backend-api.onrender.com',
  
  // Image Configuration
  MAX_IMAGE_SIZE: 5 * 1024 * 1024, // 5MB
  IMAGE_COMPRESSION_QUALITY: 0.7,
  MAX_IMAGE_WIDTH: 800,
  
  // Storage Configuration
  MAX_HISTORY_ITEMS: 50,
  MAX_ANALYTICS_EVENTS: 100,
  
  // UI Configuration
  ANIMATION_DURATION: 200,
  STAGGER_DELAY: 100,
  
  // Text Configuration
  MAX_CONTEXT_LENGTH: 150,
  
  // API Timeouts
  ANALYZE_TIMEOUT: 30000, // 30 seconds
  HEALTH_CHECK_TIMEOUT: 5000, // 5 seconds
} as const;