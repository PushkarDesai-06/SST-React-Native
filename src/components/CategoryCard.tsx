import { Pressable, StyleSheet, Text } from 'react-native';

import FallbackImage from '@/components/FallbackImage';
import { CampusColors } from '@/constants/theme';
import type { Category } from '@/data/categories';

type CategoryCardProps = {
  category: Category;
  onPress: (category: Category) => void;
};

export default function CategoryCard({ category, onPress }: CategoryCardProps) {
  return (
    <Pressable
      onPress={() => onPress(category)}
      style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
      accessibilityRole="button"
      accessibilityLabel={`Browse ${category.name}`}>
      <FallbackImage uri={category.image} label={category.name} style={styles.imageFrame} />
      <Text style={styles.name} numberOfLines={2}>
        {category.name}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: CampusColors.card,
    borderWidth: 1,
    borderColor: CampusColors.border,
    borderRadius: 16,
    padding: 8,
    alignItems: 'center',
  },
  cardPressed: {
    opacity: 0.75,
    transform: [{ scale: 0.97 }],
  },
  imageFrame: {
    width: '100%',
    aspectRatio: 1,
    borderRadius: 12,
  },
  name: {
    fontSize: 13,
    fontWeight: '700',
    color: CampusColors.ink,
    textAlign: 'center',
    marginTop: 8,
    minHeight: 34,
  },
});
