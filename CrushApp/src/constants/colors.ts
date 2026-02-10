export const colors = {
  gradientStart: '#FF6B9D',
  gradientEnd: '#C837AB',
  background: '#FFFFFF',
  backgroundSecondary: '#F8F9FA',
  success: '#10B981',
  error: '#EF4444',
  warning: '#F59E0B',
  info: '#3B82F6',
  buttonDisabled: '#D1D5DB',
  borderFocus: '#FF6B9D',

  // Aliases de base
  primary: '#FF6B9D',
  secondary: '#C837AB',
  white: '#FFFFFF',
  black: '#000000',
  primaryGradient: ['#FF6B9D', '#C837AB'],

  // Neutres
  gray: {
    50: '#F9FAFB',
    100: '#F3F4F6',
    200: '#E5E7EB',
    300: '#D1D5DB',
    400: '#9CA3AF',
    500: '#6B7280',
    600: '#4B5563',
    700: '#374151',
    800: '#1F2937',
    900: '#111827',
  },

  // Texte (compat)
  text: {
    primary: '#1A1A1A',
    secondary: '#6B7280',
    tertiary: '#9CA3AF',
    inverse: '#FFFFFF',
  },

  // Bordures (compat)
  border: {
    light: '#E5E7EB',
    medium: '#D1D5DB',
    dark: '#9CA3AF',
  },
} as const;
