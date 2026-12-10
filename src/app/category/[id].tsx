import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { Alert, FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import FallbackImage from '@/components/FallbackImage';
import ProductCard from '@/components/ProductCard';
import StatusCard from '@/components/StatusCard';
import { CampusColors } from '@/constants/theme';
import { toCategory, type Category, type CategoryRow } from '@/types/category';
import { toProduct, type Product, type ProductRow } from '@/types/product';
import { describeRequestError, supabase, supabaseConfigError } from '../../../utils/supabase';

type GridCell = {
  key: string;
  product: Product | null;
};

const isDatabaseId = (value: string | undefined): value is string => !!value && /^\d+$/.test(value);

export default function CategoryScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();

  const [category, setCategory] = useState<Category | undefined>();
  const [categoryProducts, setCategoryProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');
  const [reloadCount, setReloadCount] = useState(0);

  useEffect(() => {
    let isActive = true;

    async function loadCategory() {
      setIsLoading(true);
      setErrorMessage('');
      setCategory(undefined);
      setCategoryProducts([]);

      if (!supabase) {
        setErrorMessage(supabaseConfigError ?? 'Supabase is not configured.');
        setIsLoading(false);
        return;
      }

      if (!isDatabaseId(id)) {
        setIsLoading(false);
        return;
      }

      try {
        const [categoryResult, productResult] = await Promise.all([
          supabase.from('category').select('id, name, image').eq('id', id).maybeSingle(),
          supabase
            .from('products')
            .select('id, name, image, category_id, quantity, price')
            .eq('category_id', id)
            .order('id', { ascending: true }),
        ]);

        if (!isActive) return;

        if (categoryResult.error) {
          setErrorMessage(describeRequestError(categoryResult.error.message));
        } else if (productResult.error) {
          setErrorMessage(describeRequestError(productResult.error.message));
        } else {
          const categoryRow = categoryResult.data as CategoryRow | null;
          setCategory(categoryRow ? toCategory(categoryRow) : undefined);
          setCategoryProducts((productResult.data ?? []).map((row: ProductRow) => toProduct(row)));
        }
      } catch (caught) {
        if (!isActive) return;
        setErrorMessage(
          describeRequestError(caught instanceof Error ? caught.message : 'Network request failed'),
        );
      }

      setIsLoading(false);
    }

    void loadCategory();

    return () => {
      isActive = false;
    };
  }, [id, reloadCount]);

  const reloadCategory = () => {
    setReloadCount((count) => count + 1);
  };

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

  if (isLoading) {
    return (
      <SafeAreaView style={styles.statusScreen} edges={['left', 'right', 'bottom']}>
        <Stack.Screen options={{ title: 'Loading...' }} />
        <StatusCard
          isLoading
          title="Loading products..."
          message="Fetching this shelf from the campus catalogue."
        />
      </SafeAreaView>
    );
  }

  if (errorMessage) {
    return (
      <SafeAreaView style={styles.statusScreen} edges={['left', 'right', 'bottom']}>
        <Stack.Screen options={{ title: 'Category' }} />
        <StatusCard
          emoji="⚠️"
          title="Couldn't load this category"
          message={errorMessage}
          actionLabel={supabase ? 'Try again' : undefined}
          onAction={reloadCategory}
        />
      </SafeAreaView>
    );
  }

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
          been removed or the link is incorrect.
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

  // The spacer cell only fills the last row of an odd-sized grid. It is never a product.
  const gridCells: GridCell[] = categoryProducts.map((product) => ({
    key: `product-${product.id}`,
    product,
  }));
  if (gridCells.length % 2 !== 0) {
    gridCells.push({ key: 'layout-spacer', product: null });
  }

  return (
    <SafeAreaView style={styles.screen} edges={['left', 'right', 'bottom']}>
      <Stack.Screen options={{ title: category?.name ?? 'Category' }} />

      <FlatList
        data={gridCells}
        keyExtractor={(item) => item.key}
        numColumns={2}
        columnWrapperStyle={styles.row}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <View style={styles.productCell}>
            {item.product && <ProductCard product={item.product} onAdd={handleAdd} />}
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
    minWidth: 0,
    paddingHorizontal: 6,
  },
  statusScreen: {
    flex: 1,
    justifyContent: 'center',
    padding: 24,
    backgroundColor: CampusColors.paper,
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
