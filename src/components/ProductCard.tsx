import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import { CampusColors } from '@/constants/theme';
import type { Product } from '@/data/products';

type ProductCardProps = {
  product: Product;
  onAdd: (product: Product) => void;
};

export default function ProductCard({ product, onAdd }: ProductCardProps) {
  return (
    <View style={styles.card}>
      <View style={styles.imageFrame}>
        <Image
          source={{ uri: product.image }}
          style={styles.image}
          resizeMode="cover"
          accessibilityLabel={`${product.name} photo`}
        />
      </View>

      <Text style={styles.name} numberOfLines={2}>
        {product.name}
      </Text>
      <Text style={styles.quantity}>{product.quantity}</Text>

      <View style={styles.footer}>
        <Text style={styles.price}>₹{product.price}</Text>
        <Pressable
          onPress={() => onAdd(product)}
          style={({ pressed }) => [styles.addButton, pressed && styles.addButtonPressed]}
          hitSlop={6}
          accessibilityRole="button"
          accessibilityLabel={`Add ${product.name}`}>
          <Text style={styles.addText}>ADD</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: CampusColors.card,
    borderWidth: 1,
    borderColor: CampusColors.border,
    borderRadius: 16,
    padding: 10,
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
    fontSize: 14,
    fontWeight: '700',
    color: CampusColors.ink,
    marginTop: 10,
    minHeight: 38,
  },
  quantity: {
    fontSize: 12,
    color: CampusColors.inkMuted,
    marginTop: 2,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  price: {
    fontSize: 16,
    fontWeight: '800',
    color: CampusColors.navy,
  },
  addButton: {
    borderWidth: 1.5,
    borderColor: CampusColors.navy,
    backgroundColor: CampusColors.mustardSoft,
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 6,
  },
  addButtonPressed: {
    backgroundColor: CampusColors.mustard,
  },
  addText: {
    fontSize: 13,
    fontWeight: '800',
    color: CampusColors.navy,
    letterSpacing: 0.5,
  },
});
