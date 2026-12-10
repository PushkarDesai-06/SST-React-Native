import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';

import { CampusColors } from '@/constants/theme';

type StatusCardProps = {
  title: string;
  message: string;
  emoji?: string;
  isLoading?: boolean;
  actionLabel?: string;
  onAction?: () => void;
};

export default function StatusCard({
  title,
  message,
  emoji,
  isLoading = false,
  actionLabel,
  onAction,
}: StatusCardProps) {
  return (
    <View style={styles.card} accessibilityRole={isLoading ? 'progressbar' : 'summary'}>
      {isLoading ? (
        <ActivityIndicator size="large" color={CampusColors.navy} />
      ) : (
        emoji && <Text style={styles.emoji}>{emoji}</Text>
      )}
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.message}>{message}</Text>
      {actionLabel && onAction && (
        <Pressable
          onPress={onAction}
          style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
          accessibilityRole="button"
          accessibilityLabel={actionLabel}>
          <Text style={styles.buttonText}>{actionLabel}</Text>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    alignItems: 'center',
    backgroundColor: CampusColors.card,
    borderWidth: 1,
    borderColor: CampusColors.border,
    borderRadius: 16,
    padding: 24,
  },
  emoji: {
    fontSize: 34,
  },
  title: {
    fontSize: 17,
    fontWeight: '700',
    color: CampusColors.navy,
    marginTop: 10,
    textAlign: 'center',
  },
  message: {
    fontSize: 14,
    lineHeight: 20,
    color: CampusColors.inkMuted,
    textAlign: 'center',
    marginTop: 6,
  },
  button: {
    backgroundColor: CampusColors.navy,
    borderRadius: 12,
    paddingHorizontal: 20,
    paddingVertical: 10,
    marginTop: 16,
  },
  buttonPressed: {
    opacity: 0.8,
  },
  buttonText: {
    fontSize: 14,
    fontWeight: '700',
    color: CampusColors.onNavy,
  },
});
