import { useState } from 'react';
import {
  Image,
  StyleSheet,
  Text,
  View,
  type StyleProp,
  type TextStyle,
  type ViewStyle,
} from 'react-native';

import { CampusColors } from '@/constants/theme';

type FallbackImageProps = {
  uri: string;
  label: string;
  style?: StyleProp<ViewStyle>;
  fallbackTextStyle?: StyleProp<TextStyle>;
};

export default function FallbackImage({ uri, label, style, fallbackTextStyle }: FallbackImageProps) {
  const [hasFailed, setHasFailed] = useState(false);

  return (
    <View style={[styles.frame, style]}>
      {hasFailed ? (
        <View
          style={styles.fallback}
          accessible
          accessibilityRole="image"
          accessibilityLabel={`${label} (photo unavailable)`}>
          <Text style={styles.fallbackIcon}>🖼️</Text>
          <Text style={[styles.fallbackText, fallbackTextStyle]} numberOfLines={2}>
            {label}
          </Text>
        </View>
      ) : (
        <Image
          source={{ uri }}
          style={styles.image}
          resizeMode="cover"
          accessibilityLabel={`${label} photo`}
          onError={() => setHasFailed(true)}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  frame: {
    overflow: 'hidden',
    backgroundColor: CampusColors.mustardSoft,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  fallback: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 8,
  },
  fallbackIcon: {
    fontSize: 22,
  },
  fallbackText: {
    fontSize: 12,
    fontWeight: '700',
    color: CampusColors.navy,
    textAlign: 'center',
    marginTop: 4,
  },
});
