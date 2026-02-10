import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Animated,
} from 'react-native';
import { colors } from '../constants/colors';
import { config } from '../constants/config';
import LinearGradient from 'react-native-linear-gradient';
import { Tone } from '../types';

interface ToneSelectorProps {
  selectedTone: Tone;
  onToneChange: (tone: Tone) => void;
}

const tones = [
  { id: 'fun' as Tone, label: 'Fun' },
  { id: 'flirt' as Tone, label: 'Flirt' },
  { id: 'serious' as Tone, label: 'Sérieux' },
];

export const ToneSelector: React.FC<ToneSelectorProps> = ({
  selectedTone,
  onToneChange,
}) => {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>Choisis ton style 🎨</Text>
      <View style={styles.buttonContainer}>
        {tones.map((tone, index) => {
          const isSelected = selectedTone === tone.id;
          
          return (
            <Animated.View
              key={tone.id}
              style={[
                styles.buttonWrapper,
                isSelected && styles.selectedWrapper,
              ]}
            >
              {isSelected ? (
                <LinearGradient
                  colors={[colors.gradientStart, colors.gradientEnd]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={styles.gradientButton}
                >
                  <TouchableOpacity
                    style={[styles.button, styles.buttonSelected]}
                    onPress={() => onToneChange(tone.id)}
                    activeOpacity={0.8}
                  >
                    <Text style={[styles.buttonText, styles.buttonTextSelected]}>
                      {tone.label}
                    </Text>
                  </TouchableOpacity>
                </LinearGradient>
              ) : (
                <TouchableOpacity
                  style={[styles.button, styles.buttonUnselected]}
                  onPress={() => onToneChange(tone.id)}
                  activeOpacity={0.8}
                >
                  <Text style={[styles.buttonText, styles.buttonTextUnselected]}>
                    {tone.label}
                  </Text>
                </TouchableOpacity>
              )}
            </Animated.View>
          );
        })}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text.primary,
    marginBottom: 12,
  },
  buttonContainer: {
    flexDirection: 'row',
    gap: 8,
  },
  buttonWrapper: {
    flex: 1,
    transform: [{ scale: 1 }],
  },
  selectedWrapper: {
    transform: [{ scale: 1.05 }],
  },
  button: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  gradientButton: {
    borderRadius: 12,
  },
  buttonSelected: {
    backgroundColor: 'transparent',
    borderColor: 'transparent',
    shadowColor: colors.primary,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  buttonUnselected: {
    backgroundColor: colors.white,
    borderColor: colors.border,
  },
  buttonText: {
    fontSize: 14,
    fontWeight: '600',
  },
  buttonTextSelected: {
    color: colors.white,
  },
  buttonTextUnselected: {
    color: colors.text.secondary,
  },
});
