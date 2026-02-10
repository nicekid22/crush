import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  StatusBar,
  Image,
  Alert,
  Share,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import * as Haptics from 'expo-haptics';
import { colors } from '../constants/colors';
import { Analysis } from '../types';
import { OpenerCard } from '../components/OpenerCard';
import { trackEvent } from '../services/analytics';
import { saveAnalysis } from '../services/storage';
import { ArrowLeft, Share2, Bookmark } from 'lucide-react-native';

interface ResultsScreenProps {
  navigation: any;
  route: {
    params: {
      analysis: Analysis;
    };
  };
}

export const ResultsScreen: React.FC<ResultsScreenProps> = ({ navigation, route }) => {
  const { analysis } = route.params;
  const [isSaved, setIsSaved] = useState(false);

  const handleCopy = (type: 'comment' | 'story_reply' | 'dm') => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    trackEvent('opener_copied', { type });
  };

  const handleShare = async () => {
    try {
      const message = `Mes openers CRUSH!\n\nCommentaire: ${analysis.openers.comment}\nStory: ${analysis.openers.story_reply}\nDM: ${analysis.openers.dm}`;
      
      await Share.share({
        message,
      });
      
      trackEvent('analysis_shared');
    } catch (error) {
      console.error('Share error:', error);
    }
  };

  const handleSave = async () => {
    try {
      if (!isSaved) {
        await saveAnalysis(analysis);
        setIsSaved(true);
        trackEvent('analysis_saved');
        
        // Reset après 2 secondes
        setTimeout(() => setIsSaved(false), 2000);
      }
    } catch (error) {
      console.error('Save error:', error);
    }
  };

  const handleNewAnalysis = () => {
    navigation.navigate('Home');
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <ArrowLeft color={colors.text.secondary} size={20} />
          <Text style={styles.backButtonText}>Retour</Text>
        </TouchableOpacity>
        
        <Text style={styles.title}>Tes openers ✨</Text>
        
        <TouchableOpacity style={styles.newAnalysisButton} onPress={handleNewAnalysis}>
          <Text style={styles.newAnalysisText}>Nouvelle analyse</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Image Preview */}
        <View style={styles.imagePreviewContainer}>
          <Image
            source={{ uri: analysis.imageUri }}
            style={styles.imagePreview}
          />
        </View>

        {/* Openers */}
        <View style={styles.openersContainer}>
          <OpenerCard
            type="comment"
            text={analysis.openers.comment}
            onCopy={() => handleCopy('comment')}
          />
          
          <OpenerCard
            type="story_reply"
            text={analysis.openers.story_reply}
            onCopy={() => handleCopy('story_reply')}
          />
          
          <OpenerCard
            type="dm"
            text={analysis.openers.dm}
            onCopy={() => handleCopy('dm')}
          />
        </View>
      </ScrollView>

      {/* Footer */}
      <View style={styles.footer}>
        <TouchableOpacity style={styles.footerButton} onPress={handleShare}>
          <LinearGradient
            colors={['#667eea', '#764ba2']}
            style={styles.footerGradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          >
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
              <Share2 color={colors.white} size={18} />
              <Text style={styles.footerButtonText}>Partager</Text>
            </View>
          </LinearGradient>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.footerButton} onPress={handleSave}>
          <LinearGradient
            colors={isSaved ? ['#10b981', '#059669'] : ['#f59e0b', '#d97706']}
            style={styles.footerGradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          >
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
              <Bookmark color={colors.white} size={18} />
              <Text style={styles.footerButtonText}>
                {isSaved ? 'Sauvegardé' : 'Sauvegarder'}
              </Text>
            </View>
          </LinearGradient>
        </TouchableOpacity>
      </View>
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
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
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
  newAnalysisButton: {
    padding: 8,
  },
  newAnalysisText: {
    fontSize: 14,
    color: colors.primary,
    fontWeight: '600',
  },
  content: {
    flex: 1,
  },
  imagePreviewContainer: {
    alignItems: 'center',
    marginVertical: 20,
  },
  imagePreview: {
    width: 100,
    height: 100,
    borderRadius: 12,
    shadowColor: colors.black,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
  openersContainer: {
    paddingHorizontal: 24,
  },
  footer: {
    flexDirection: 'row',
    padding: 24,
    gap: 12,
  },
  footerButton: {
    flex: 1,
  },
  footerGradient: {
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  footerButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.white,
  },
});
