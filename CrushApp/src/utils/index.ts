export const compressImage = async (uri: string): Promise<string> => {
  // Cette fonction sera implémentée avec expo-image-manipulator
  // Pour l'instant, on retourne l'URI d'origine
  return uri;
};

export const formatDate = (timestamp: number): string => {
  const now = Date.now();
  const diff = now - timestamp;
  
  const seconds = Math.floor(diff / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);
  
  if (days > 0) {
    if (days === 1) return 'Hier';
    return `Il y a ${days} jours`;
  }
  
  if (hours > 0) {
    return `Il y a ${hours}h`;
  }
  
  if (minutes > 0) {
    return `Il y a ${minutes}min`;
  }
  
  return 'À l\'instant';
};

export const truncateText = (text: string, maxLength: number): string => {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength) + '...';
};