import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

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
      <View style={styles.imageFrame}>
        <Image
          source={{ uri: category.image }}
          style={styles.image}
          resizeMode="cover"
          accessibilityLabel={`${category.name} category photo`}
        />
      </View>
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
    overflow: 'hidden',
    backgroundColor: CampusColors.mustardSoft,
  },
  image: {
    width: '100%',
    height: '100%',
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
