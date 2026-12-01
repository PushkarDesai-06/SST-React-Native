import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { Alert, FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import FallbackImage from '@/components/FallbackImage';
import ProductCard from '@/components/ProductCard';
import { CampusColors } from '@/constants/theme';
import { categories } from '@/data/categories';
import { products, type Product } from '@/data/products';

export default function CategoryScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const category = categories.find((item) => item.id === id);
  const categoryProducts = products.filter((product) => product.categoryId === id);

  const handleAdd = (product: Product) => {
    Alert.alert('Cart coming soon', `${product.name} can't be added just yet. The CampusStore cart is coming soon!`);
  };

  const goBackHome = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/');
    }
  };

  if (!category) {
    return (
      <SafeAreaView style={styles.notFoundScreen} edges={['left', 'right', 'bottom']}>
        <Stack.Screen options={{ title: 'Category' }} />
        <View style={styles.notFoundBadge}>
          <Text style={styles.notFoundBadgeText}>404</Text>
        </View>
        <Text style={styles.notFoundTitle}>Category not found</Text>
        <Text style={styles.notFoundText}>
          There is no CampusStore category with the ID &quot;{id ?? 'unknown'}&quot;. It may have
          been renamed or the link is incorrect.
        </Text>
        <Pressable
          onPress={goBackHome}
          style={({ pressed }) => [styles.homeButton, pressed && styles.homeButtonPressed]}
          accessibilityRole="button"
          accessibilityLabel="Back to Home">
          <Text style={styles.homeButtonText}>Back to Home</Text>
        </Pressable>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.screen} edges={['left', 'right', 'bottom']}>
      <Stack.Screen options={{ title: category?.name ?? 'Category' }} />

      <FlatList
        data={categoryProducts}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={styles.row}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <View style={styles.productCell}>
            <ProductCard product={item} onAdd={handleAdd} />
          </View>
        )}
        ListHeaderComponent={
          <View style={styles.header}>
            <FallbackImage
              uri={category.image}
              label={category.name}
              style={styles.hero}
              fallbackTextStyle={styles.heroFallbackText}
            />
            <Text style={styles.categoryName}>{category.name}</Text>
            <Text style={styles.productCount}>
              {categoryProducts.length} {categoryProducts.length === 1 ? 'item' : 'items'} available
            </Text>
          </View>
        }
        ListEmptyComponent={
          <View style={styles.emptyCard}>
            <Text style={styles.emptyEmoji}>🛒</Text>
            <Text style={styles.emptyTitle}>Shelf is empty right now</Text>
            <Text style={styles.emptyText}>
              {category.name} is a real CampusStore category, but nothing is stocked in it yet.
              Check back after the next restock.
            </Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: CampusColors.paper,
  },
  listContent: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 32,
  },
  row: {
    marginHorizontal: -6,
    marginBottom: 12,
  },
  productCell: {
    flex: 1,
    maxWidth: '50%',
    paddingHorizontal: 6,
  },
  header: {
    marginBottom: 16,
  },
  hero: {
    width: '100%',
    aspectRatio: 2.2,
    borderRadius: 20,
  },
  heroFallbackText: {
    fontSize: 22,
  },
  categoryName: {
    fontSize: 26,
    fontWeight: '800',
    color: CampusColors.ink,
    marginTop: 16,
  },
  productCount: {
    fontSize: 14,
    color: CampusColors.inkMuted,
    marginTop: 4,
  },
  emptyCard: {
    alignItems: 'center',
    backgroundColor: CampusColors.mustardSoft,
    borderRadius: 16,
    padding: 24,
  },
  emptyEmoji: {
    fontSize: 34,
  },
  emptyTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: CampusColors.navy,
    marginTop: 8,
  },
  emptyText: {
    fontSize: 14,
    lineHeight: 20,
    color: CampusColors.ink,
    textAlign: 'center',
    marginTop: 6,
  },
  notFoundScreen: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 32,
    backgroundColor: CampusColors.card,
  },
  notFoundBadge: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: CampusColors.navy,
    alignItems: 'center',
    justifyContent: 'center',
  },
  notFoundBadgeText: {
    fontSize: 28,
    fontWeight: '800',
    color: CampusColors.mustard,
  },
  notFoundTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: CampusColors.ink,
    marginTop: 18,
  },
  notFoundText: {
    fontSize: 14,
    lineHeight: 20,
    color: CampusColors.inkMuted,
    textAlign: 'center',
    marginTop: 8,
  },
  homeButton: {
    backgroundColor: CampusColors.navy,
    borderRadius: 12,
    paddingHorizontal: 20,
    paddingVertical: 12,
    marginTop: 20,
  },
  homeButtonPressed: {
    opacity: 0.8,
  },
  homeButtonText: {
    fontSize: 15,
    fontWeight: '700',
    color: CampusColors.onNavy,
  },
});
