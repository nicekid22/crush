import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  SafeAreaView,
  StatusBar,
  Image,
  Alert,
} from 'react-native';
import { Swipeable } from 'react-native-gesture-handler';
import { ChevronRight, Trash2, Image as ImageIcon, ArrowLeft } from 'lucide-react-native';
import { colors } from '../constants/colors';
import { Analysis } from '../types';
import { getHistory, deleteAnalysis, clearHistory } from '../services/storage';
import { formatDate } from '../utils';
import { trackEvent } from '../services/analytics';

interface HistoryScreenProps {
  navigation: any;
}

export const HistoryScreen: React.FC<HistoryScreenProps> = ({ navigation }) => {
  const [history, setHistory] = useState<Analysis[]>([]);

  useEffect(() => {
    loadHistory();
    trackEvent('history_viewed');
  }, []);

  const loadHistory = async () => {
    try {
      const data = await getHistory();
      setHistory(data);
    } catch (error) {
      console.error('Load history error:', error);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteAnalysis(id);
      await loadHistory();
      trackEvent('analysis_deleted');
    } catch (error) {
      console.error('Delete error:', error);
    }
  };

  const handleClearAll = () => {
    Alert.alert(
      'Supprimer l\'historique',
      'Êtes-vous sûr de vouloir supprimer toutes les analyses ?',
      [
        { text: 'Annuler', style: 'cancel' },
        {
          text: 'Supprimer',
          style: 'destructive',
          onPress: async () => {
            try {
              await clearHistory();
              setHistory([]);
              trackEvent('history_cleared');
            } catch (error) {
              console.error('Clear history error:', error);
            }
          },
        },
      ]
    );
  };

  const handleItemPress = (item: Analysis) => {
    navigation.navigate('Results', { analysis: item });
  };

  const renderRightAction = (item: Analysis) => (
    <TouchableOpacity
      style={styles.deleteButton}
      onPress={() => handleDelete(item.id)}
    >
      <Text style={styles.deleteButtonText}>Supprimer</Text>
    </TouchableOpacity>
  );

  const renderItem = ({ item }: { item: Analysis }) => {
    const toneColors = {
      fun: '#FF6B9D',
      flirt: '#C837AB',
      serious: '#6B7280',
    };

    return (
      <Swipeable renderRightActions={() => renderRightAction(item)}>
        <TouchableOpacity
          style={styles.item}
          onPress={() => handleItemPress(item)}
          activeOpacity={0.8}
        >
          <Image source={{ uri: item.imageUri }} style={styles.thumbnail} />
          
          <View style={styles.itemContent}>
            <Text style={styles.date}>{formatDate(item.timestamp)}</Text>
            <View style={[styles.toneBadge, { backgroundColor: toneColors[item.tone] + '20' }]}>
              <Text style={[styles.toneText, { color: toneColors[item.tone] }]}>
                {item.tone === 'fun' ? 'Fun' : item.tone === 'flirt' ? 'Flirt' : 'Sérieux'}
              </Text>
            </View>
          </View>
          
          <ChevronRight color={colors.textTertiary} size={20} />
        </TouchableOpacity>
      </Swipeable>
    );
  };

  const renderEmpty = () => (
    <View style={styles.emptyContainer}>
      <ImageIcon color={colors.textTertiary} size={64} />
      <Text style={styles.emptyTitle}>Aucune analyse pour le moment</Text>
      <Text style={styles.emptyText}>
        Commence par analyser une photo pour voir tes openers ici
      </Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Text style={styles.backButtonText}>← Retour</Text>
        </TouchableOpacity>
        
        <Text style={styles.title}>Historique</Text>
        
        {history.length > 0 && (
          <TouchableOpacity style={styles.clearButton} onPress={handleClearAll}>
            <Text style={styles.clearButtonText}>Tout supprimer</Text>
          </TouchableOpacity>
        )}
      </View>

      {/* History List */}
      <FlatList
        data={history}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        ListEmptyComponent={renderEmpty}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 16,
  },
  backButton: {
    padding: 8,
  },
  backButtonText: {
    fontSize: 16,
    color: colors.text.secondary,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.text.primary,
  },
  clearButton: {
    padding: 8,
  },
  clearButtonText: {
    fontSize: 14,
    color: colors.error,
    fontWeight: '500',
  },
  list: {
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 16,
    marginVertical: 4,
    shadowColor: colors.black,
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  thumbnail: {
    width: 60,
    height: 60,
    borderRadius: 8,
    marginRight: 16,
  },
  itemContent: {
    flex: 1,
    gap: 4,
  },
  date: {
    fontSize: 14,
    color: colors.text.primary,
    fontWeight: '500',
  },
  toneBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  toneText: {
    fontSize: 12,
    fontWeight: '600',
  },
  chevron: {
    marginLeft: 8,
  },
  deleteButton: {
    backgroundColor: colors.error,
    justifyContent: 'center',
    alignItems: 'center',
    width: 80,
    borderRadius: 12,
    marginVertical: 4,
  },
  deleteButtonText: {
    color: colors.white,
    fontWeight: '600',
    fontSize: 14,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32,
  },
  emptyEmoji: {
    fontSize: 64,
    marginBottom: 16,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.text.primary,
    marginBottom: 8,
    textAlign: 'center',
  },
  emptyText: {
    fontSize: 14,
    color: colors.text.secondary,
    textAlign: 'center',
    lineHeight: 20,
  },
});
