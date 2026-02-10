import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Animated,
} from 'react-native';
import * as Clipboard from 'expo-clipboard';
import { colors } from '../constants/colors';
import { MessageSquare, Reply, Mail } from 'lucide-react-native';

interface OpenerCardProps {
  type: 'comment' | 'story_reply' | 'dm';
  text: string;
  onCopy?: () => void;
}

const typeConfig = {
  comment: {
    Icon: MessageSquare,
    label: 'Commentaire public',
  },
  story_reply: {
    Icon: Reply,
    label: 'Réponse à sa story',
  },
  dm: {
    Icon: Mail,
    label: 'Premier DM froid',
  },
} as const;

export const OpenerCard: React.FC<OpenerCardProps> = ({
  type,
  text,
  onCopy,
}) => {
  const [copied, setCopied] = useState(false);
  const [scaleAnim] = useState(new Animated.Value(1));

  const handleCopy = async () => {
    try {
      await Clipboard.setStringAsync(text);
      setCopied(true);
      
      // Animation de feedback
      Animated.sequence([
        Animated.timing(scaleAnim, {
          toValue: 0.95,
          duration: 100,
          useNativeDriver: true,
        }),
        Animated.timing(scaleAnim, {
          toValue: 1,
          duration: 100,
          useNativeDriver: true,
        }),
      ]).start();

      if (onCopy) {
        onCopy();
      }

      // Reset après 2 secondes
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error('Copy error:', error);
    }
  };

  const meta = typeConfig[type];

  return (
    <Animated.View style={[styles.container, { transform: [{ scale: scaleAnim }] }]}>
      <View style={styles.content}>
        <View style={styles.header}>
          <meta.Icon color={colors.text.secondary} size={24} />
          <Text style={styles.label}>{meta.label}</Text>
        </View>
        
        <Text style={styles.text}>{text}</Text>
        
        <TouchableOpacity
          style={[styles.copyButton, copied && styles.copyButtonCopied]}
          onPress={handleCopy}
        >
          <Text style={[styles.copyButtonText, copied && styles.copyButtonTextCopied]}>
            {copied ? '✓ Copié !' : 'Copier'}
          </Text>
        </TouchableOpacity>
      </View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.white,
    borderRadius: 16,
    padding: 20,
    marginVertical: 8,
    shadowColor: colors.black,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  content: {
    gap: 12,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  label: {
    fontSize: 14,
    color: colors.text.secondary,
    fontWeight: '500',
  },
  text: {
    fontSize: 16,
    color: colors.text.primary,
    lineHeight: 24,
  },
  copyButton: {
    alignSelf: 'flex-end',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.primary,
    backgroundColor: colors.white,
  },
  copyButtonCopied: {
    backgroundColor: colors.success,
    borderColor: colors.success,
  },
  copyButtonText: {
    fontSize: 14,
    color: colors.primary,
    fontWeight: '600',
  },
  copyButtonTextCopied: {
    color: colors.white,
  },
});
