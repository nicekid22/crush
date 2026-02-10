import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  StatusBar,
  TextInput,
  Alert,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import * as Haptics from 'expo-haptics';
import { colors } from '../constants/colors';
import { config } from '../constants/config';
import { Tone } from '../types';
import { PhotoUploader } from '../components/PhotoUploader';
import { ToneSelector } from '../components/ToneSelector';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { analyzePhoto, checkHealth } from '../services/api';
import { saveAnalysis } from '../services/storage';
import { trackEvent } from '../services/analytics';
import { History } from 'lucide-react-native';

interface HomeScreenProps {
  navigation: any;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({ navigation }) => {
  const [imageUri, setImageUri] = useState<string | null>(null);
  const [selectedTone, setSelectedTone] = useState<Tone>('fun');
  const [context, setContext] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleImageSelected = (uri: string) => {
    setImageUri(uri);
    trackEvent('photo_uploaded');
  };

  const handleImageRemoved = () => {
    setImageUri(null);
  };

  const handleAnalyze = async () => {
    if (!imageUri) {
      Alert.alert('Erreur', 'Veuillez sélectionner une image');
      return;
    }

    setIsLoading(true);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    
    try {
      const healthy = await checkHealth();
      if (!healthy) {
        Alert.alert('Serveur indisponible', "Le backend n'est pas accessible. Réessaie plus tard.");
        setIsLoading(false);
        return;
      }
      trackEvent('photo_analyzed', { tone: selectedTone, hasContext: !!context });
      
      const response = await analyzePhoto(imageUri, context, selectedTone);
      
      if (response.success) {
        // Sauvegarder l'analyse
        await saveAnalysis({
          imageUri: imageUri,
          context: context,
          tone: selectedTone,
          openers: response.openers,
        });

        // Naviguer vers l'écran de résultats
        navigation.navigate('Results', {
          analysis: {
            id: Date.now().toString(),
            timestamp: Date.now(),
            imageUri: imageUri,
            context: context,
            tone: selectedTone,
            openers: response.openers,
          },
        });
      } else {
        Alert.alert('Erreur', response.error || 'Une erreur est survenue');
      }
    } catch (error) {
      console.error('Analyze error:', error);
      Alert.alert('Erreur', 'Impossible d\'analyser l\'image. Vérifiez votre connexion.');
    } finally {
      setIsLoading(false);
    }
  };

  const goToHistory = () => {
    navigation.navigate('History');
  };

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <LoadingSpinner text="Analyse en cours..." />
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.logoContainer}>
          <LinearGradient
            colors={colors.primaryGradient}
            style={styles.logoGradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          >
            <Text style={styles.logo}>CRUSH!</Text>
          </LinearGradient>
          <Text style={styles.subtitle}>L'assistant IA pour ton crush</Text>
        </View>
        
        <TouchableOpacity style={styles.historyButton} onPress={goToHistory}>
          <History color={colors.textSecondary} size={24} />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Photo Uploader */}
        <PhotoUploader
          imageUri={imageUri}
          onImageSelected={handleImageSelected}
          onImageRemoved={handleImageRemoved}
        />

        {/* Tone Selector */}
        <ToneSelector
          selectedTone={selectedTone}
          onToneChange={setSelectedTone}
        />

        {/* Context Input */}
        <View style={styles.contextContainer}>
          <Text style={styles.label}>Contexte additionnel (optionnel)</Text>
          <TextInput
            style={styles.contextInput}
            placeholder="Ex: Elle aime le sport, elle était en vacances à Bali..."
            placeholderTextColor={colors.text.tertiary}
            value={context}
            onChangeText={setContext}
            multiline
            maxLength={config.MAX_CONTEXT_LENGTH}
            textAlignVertical="top"
          />
          <Text style={styles.characterCount}>
            {context.length}/{config.MAX_CONTEXT_LENGTH}
          </Text>
        </View>

        {/* Analyze Button */}
        <TouchableOpacity
          style={[
            styles.analyzeButton,
            !imageUri && styles.analyzeButtonDisabled,
          ]}
          onPress={handleAnalyze}
          disabled={!imageUri}
          activeOpacity={0.8}
        >
          <LinearGradient
            colors={imageUri ? colors.primaryGradient : [colors.gray[300], colors.gray[400]]}
            style={styles.analyzeGradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          >
            <Text style={styles.analyzeButtonText}>Analyser</Text>
          </LinearGradient>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 16,
  },
  logoContainer: {
    flex: 1,
  },
  logoGradient: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  logo: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.white,
  },
  subtitle: {
    fontSize: 14,
    color: colors.text.secondary,
    marginTop: 4,
  },
  historyButton: {
    padding: 8,
  },
  historyIcon: {
    fontSize: 24,
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
  },
  contextContainer: {
    marginVertical: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text.primary,
    marginBottom: 12,
  },
  contextInput: {
    height: 100,
    borderWidth: 1,
    borderColor: colors.border.medium,
    borderRadius: 12,
    padding: 12,
    fontSize: 16,
    color: colors.text.primary,
  },
  characterCount: {
    fontSize: 12,
    color: colors.text.tertiary,
    textAlign: 'right',
    marginTop: 4,
  },
  analyzeButton: {
    marginVertical: 20,
    borderRadius: 25,
    shadowColor: colors.primary,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 4.65,
    elevation: 8,
  },
  analyzeButtonDisabled: {
    opacity: 0.5,
    shadowOpacity: 0.1,
    elevation: 2,
  },
  analyzeGradient: {
    paddingVertical: 18,
    borderRadius: 25,
    alignItems: 'center',
  },
  analyzeButtonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.white,
  },
});
