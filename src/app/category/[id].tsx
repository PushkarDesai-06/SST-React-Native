import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { CampusColors } from '@/constants/theme';
import { categories } from '@/data/categories';

export default function CategoryScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const category = categories.find((item) => item.id === id);

  const goBackHome = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/');
    }
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['left', 'right', 'bottom']}>
      <Stack.Screen options={{ title: category?.name ?? 'Category' }} />

      {category ? (
        <ScrollView contentContainerStyle={styles.content}>
          <View style={styles.hero}>
            <Image
              source={{ uri: category.image }}
              style={styles.heroImage}
              resizeMode="cover"
              accessibilityLabel={`${category.name} category photo`}
            />
          </View>

          <Text style={styles.categoryName}>{category.name}</Text>
          <Text style={styles.categoryId}>Category ID: {category.id}</Text>

          <View style={styles.placeholderCard}>
            <Text style={styles.placeholderEmoji}>📦</Text>
            <Text style={styles.placeholderTitle}>Products coming next</Text>
            <Text style={styles.placeholderText}>
              {category.name} items will appear here in the next update.
            </Text>
          </View>
        </ScrollView>
      ) : (
        <View style={styles.notFound}>
          <Text style={styles.notFoundEmoji}>🧭</Text>
          <Text style={styles.notFoundTitle}>Category not found</Text>
          <Text style={styles.notFoundText}>
            There is no CampusStore category with the ID &quot;{id ?? 'unknown'}&quot;.
          </Text>
          <Pressable
            onPress={goBackHome}
            style={({ pressed }) => [styles.homeButton, pressed && styles.homeButtonPressed]}
            accessibilityRole="button"
            accessibilityLabel="Back to Home">
            <Text style={styles.homeButtonText}>Back to Home</Text>
          </Pressable>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: CampusColors.paper,
  },
  content: {
    padding: 20,
  },
  hero: {
    width: '100%',
    aspectRatio: 16 / 9,
    borderRadius: 20,
    overflow: 'hidden',
    backgroundColor: CampusColors.mustardSoft,
  },
  heroImage: {
    width: '100%',
    height: '100%',
  },
  categoryName: {
    fontSize: 26,
    fontWeight: '800',
    color: CampusColors.ink,
    marginTop: 18,
  },
  categoryId: {
    fontSize: 13,
    color: CampusColors.inkMuted,
    marginTop: 4,
  },
  placeholderCard: {
    alignItems: 'center',
    backgroundColor: CampusColors.card,
    borderWidth: 1,
    borderColor: CampusColors.border,
    borderStyle: 'dashed',
    borderRadius: 16,
    padding: 24,
    marginTop: 24,
  },
  placeholderEmoji: {
    fontSize: 34,
  },
  placeholderTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: CampusColors.navy,
    marginTop: 8,
  },
  placeholderText: {
    fontSize: 14,
    lineHeight: 20,
    color: CampusColors.inkMuted,
    textAlign: 'center',
    marginTop: 4,
  },
  notFound: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 32,
  },
  notFoundEmoji: {
    fontSize: 48,
  },
  notFoundTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: CampusColors.ink,
    marginTop: 12,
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
