import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import Swiper from 'react-native-swiper';
import LinearGradient from 'react-native-linear-gradient';
import { colors } from '../constants/colors';
import { config } from '../constants/config';
import { OnboardingSlide } from '../types';
import { Camera, Brain, MessageSquare, Zap } from 'lucide-react-native';

const { width } = Dimensions.get('window');

const slides: OnboardingSlide[] = [
  {
    id: 1,
    title: 'Brise la glace avec ton crush',
    description: 'Upload une story Instagram/TikTok et reçois des openers parfaits générés par IA',
    Icon: Camera,
  },
  {
    id: 2,
    title: 'IA qui comprend le contexte',
    description: 'Notre IA analyse visuellement la photo et génère des accroches personnalisées',
    Icon: Brain,
  },
  {
    id: 3,
    title: 'Copie & envoie en 2 secondes',
    description: 'Choisis ton style, copie l\'opener et envoie. Simple et efficace.',
    Icon: Zap,
  },
];

interface OnboardingScreenProps {
  onComplete: () => void;
}

export const OnboardingScreen: React.FC<OnboardingScreenProps> = ({ onComplete }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleSkip = () => {
    onComplete();
  };

  const handleGetStarted = () => {
    onComplete();
  };

  const renderSlide = (slide: OnboardingSlide, index: number) => (
    <View style={styles.slide} key={slide.id}>
      <View style={styles.content}>
        <slide.Icon color={colors.textTertiary} size={80} />
        <Text style={styles.title}>{slide.title}</Text>
        <Text style={styles.description}>{slide.description}</Text>
      </View>
      
      {index === slides.length - 1 && (
        <TouchableOpacity style={styles.getStartedButton} onPress={handleGetStarted}>
          <LinearGradient
            colors={colors.primaryGradient}
            style={styles.gradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          >
            <Text style={styles.getStartedText}>Commencer</Text>
          </LinearGradient>
        </TouchableOpacity>
      )}
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      
      <TouchableOpacity style={styles.skipButton} onPress={handleSkip}>
        <Text style={styles.skipText}>Passer</Text>
      </TouchableOpacity>

      <Swiper
        style={styles.wrapper}
        showsButtons={false}
        dot={<View style={styles.dot} />}
        activeDot={<View style={styles.activeDot} />}
        paginationStyle={styles.pagination}
        loop={false}
        onIndexChanged={setCurrentIndex}
      >
        {slides.map(renderSlide)}
      </Swiper>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  skipButton: {
    position: 'absolute',
    top: 16,
    right: 24,
    zIndex: 1,
    padding: 8,
  },
  skipText: {
    fontSize: 16,
    color: colors.text.secondary,
    fontWeight: '500',
  },
  wrapper: {},
  slide: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32,
  },
  content: {
    alignItems: 'center',
    marginBottom: 60,
  },
  emoji: {
    marginBottom: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: colors.text.primary,
    textAlign: 'center',
    marginBottom: 16,
    lineHeight: 34,
  },
  description: {
    fontSize: 16,
    color: colors.text.secondary,
    textAlign: 'center',
    lineHeight: 24,
    paddingHorizontal: 16,
  },
  getStartedButton: {
    position: 'absolute',
    bottom: 40,
    left: 32,
    right: 32,
  },
  gradient: {
    paddingVertical: 16,
    borderRadius: 25,
    alignItems: 'center',
  },
  getStartedText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.white,
  },
  pagination: {
    bottom: 20,
  },
  dot: {
    backgroundColor: colors.gray[300],
    width: 8,
    height: 8,
    borderRadius: 4,
    marginLeft: 3,
    marginRight: 3,
    marginTop: 3,
    marginBottom: 3,
  },
  activeDot: {
    backgroundColor: colors.primary,
    width: 8,
    height: 8,
    borderRadius: 4,
    marginLeft: 3,
    marginRight: 3,
    marginTop: 3,
    marginBottom: 3,
  },
});
