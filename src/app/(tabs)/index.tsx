import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import {
  Pressable,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import CategoryCard from '@/components/CategoryCard';
import StatusCard from '@/components/StatusCard';
import { BottomTabInset, CampusColors } from '@/constants/theme';
import { toCategory, type Category, type CategoryRow } from '@/types/category';
import { describeRequestError, supabase, supabaseConfigError } from '../../../utils/supabase';

export default function HomeScreen() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const trimmedQuery = searchQuery.trim();

  const [categoryList, setCategoryList] = useState<Category[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');
  const [reloadCount, setReloadCount] = useState(0);

  useEffect(() => {
    let isActive = true;

    async function loadCategories() {
      setIsLoading(true);
      setErrorMessage('');

      if (!supabase) {
        setErrorMessage(supabaseConfigError ?? 'Supabase is not configured.');
        setCategoryList([]);
        setIsLoading(false);
        return;
      }

      try {
        const { data, error } = await supabase
          .from('category')
          .select('id, name, image')
          .order('id', { ascending: true });

        if (!isActive) return;

        if (error) {
          setErrorMessage(describeRequestError(error.message));
          setCategoryList([]);
        } else {
          setCategoryList((data ?? []).map((row: CategoryRow) => toCategory(row)));
        }
      } catch (caught) {
        if (!isActive) return;
        setErrorMessage(describeRequestError(caught instanceof Error ? caught.message : 'Network request failed'));
        setCategoryList([]);
      }

      setIsLoading(false);
    }

    void loadCategories();

    return () => {
      isActive = false;
    };
  }, [reloadCount]);

  const reloadCategories = () => {
    setReloadCount((count) => count + 1);
  };

  const clearSearch = () => {
    setSearchQuery('');
  };

  const handleCategoryPress = (category: Category) => {
    router.push({
      pathname: '/category/[id]',
      params: { id: category.id },
    });
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <View style={styles.header}>
        <View style={styles.brandRow}>
          <View style={styles.brandDetails}>
            <Text style={styles.appName}>CampusStore</Text>
            <Text style={styles.tagline}>Ready for your next class</Text>
          </View>

          <View style={styles.openBadge}>
            <Text style={styles.openBadgeText}>Open till 11 PM</Text>
          </View>
        </View>

        <View style={styles.locationRow}>
          <Text style={styles.locationPin}>📍</Text>
          <View style={styles.locationDetails}>
            <Text style={styles.locationLabel}>Pickup counter</Text>
            <Text style={styles.locationText}>Central Library Block, North Campus</Text>
          </View>
        </View>

        <View style={styles.searchBox}>
          <Text style={styles.searchIcon}>🔍</Text>
          <TextInput
            style={styles.searchInput}
            placeholder="Search notebooks, snacks, bottles..."
            placeholderTextColor={CampusColors.inkMuted}
            accessibilityLabel="Search campus essentials"
            value={searchQuery}
            onChangeText={setSearchQuery}
            autoCorrect={false}
            returnKeyType="search"
          />
          {searchQuery.length > 0 && (
            <Pressable
              onPress={clearSearch}
              style={styles.clearButton}
              hitSlop={8}
              accessibilityRole="button"
              accessibilityLabel="Clear search">
              <Text style={styles.clearText}>✕</Text>
            </Pressable>
          )}
        </View>

        {trimmedQuery.length > 0 && (
          <Text style={styles.searchPreview} numberOfLines={1}>
            Searching for: {trimmedQuery}
          </Text>
        )}
      </View>

      <ScrollView
        style={styles.body}
        contentContainerStyle={styles.bodyContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        refreshControl={
          <RefreshControl
            refreshing={isLoading && categoryList.length > 0}
            onRefresh={reloadCategories}
            tintColor={CampusColors.navy}
          />
        }>
        <View style={styles.noticeCard}>
          <Text style={styles.noticeEmoji}>📝</Text>
          <View style={styles.noticeDetails}>
            <Text style={styles.noticeTitle}>Mid-sem week is here</Text>
            <Text style={styles.noticeText}>
              Stock up on pens, sticky notes and snacks before the library gets crowded.
            </Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Shop by Category</Text>
        <Text style={styles.sectionIntro}>
          From gel pens before a quiz to late-night noodles after a lab session, CampusStore keeps
          the everyday essentials of hostel life sorted into simple categories.
        </Text>

        {isLoading && categoryList.length === 0 ? (
          <View style={styles.statusArea}>
            <StatusCard
              isLoading
              title="Loading categories..."
              message="Fetching the latest campus catalogue."
            />
          </View>
        ) : errorMessage ? (
          <View style={styles.statusArea}>
            <StatusCard
              emoji="⚠️"
              title="Couldn't load categories"
              message={errorMessage}
              actionLabel={supabase ? 'Try again' : undefined}
              onAction={reloadCategories}
            />
          </View>
        ) : categoryList.length === 0 ? (
          <View style={styles.statusArea}>
            <StatusCard
              emoji="🗂️"
              title="No categories yet"
              message="The campus catalogue is empty right now. Check back after the store adds categories."
              actionLabel="Refresh"
              onAction={reloadCategories}
            />
          </View>
        ) : (
          <View style={styles.categoryGrid}>
            {categoryList.map((category) => (
              <View key={category.id} style={styles.categoryCell}>
                <CategoryCard category={category} onPress={handleCategoryPress} />
              </View>
            ))}
          </View>
        )}

        <View style={styles.timingRow}>
          <View style={styles.timingTile}>
            <Text style={styles.timingLabel}>Weekdays</Text>
            <Text style={styles.timingValue}>8 AM to 11 PM</Text>
          </View>
          <View style={styles.timingTile}>
            <Text style={styles.timingLabel}>Weekends</Text>
            <Text style={styles.timingValue}>10 AM to 9 PM</Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: CampusColors.navy,
  },

  header: {
    backgroundColor: CampusColors.navy,
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 20,
  },
  brandRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  brandDetails: {
    flex: 1,
  },
  appName: {
    fontSize: 26,
    fontWeight: '800',
    color: CampusColors.onNavy,
    letterSpacing: 0.3,
  },
  tagline: {
    fontSize: 14,
    color: CampusColors.onNavyMuted,
    marginTop: 2,
  },
  openBadge: {
    backgroundColor: CampusColors.mustard,
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 6,
    marginLeft: 12,
  },
  openBadgeText: {
    fontSize: 12,
    fontWeight: '700',
    color: CampusColors.navy,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 16,
  },
  locationPin: {
    fontSize: 20,
    marginRight: 8,
  },
  locationDetails: {
    flex: 1,
  },
  locationLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: CampusColors.mustard,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
  },
  locationText: {
    fontSize: 15,
    fontWeight: '600',
    color: CampusColors.onNavy,
    marginTop: 2,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: CampusColors.card,
    borderRadius: 14,
    paddingHorizontal: 14,
    height: 50,
    marginTop: 18,
  },
  searchIcon: {
    fontSize: 16,
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    color: CampusColors.ink,
    paddingVertical: 0,
  },
  clearButton: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: CampusColors.paper,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 8,
  },
  clearText: {
    fontSize: 13,
    fontWeight: '700',
    color: CampusColors.inkMuted,
  },
  searchPreview: {
    fontSize: 14,
    fontWeight: '600',
    color: CampusColors.mustard,
    marginTop: 12,
  },

  body: {
    flex: 1,
    backgroundColor: CampusColors.paper,
  },
  bodyContent: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: BottomTabInset + 32,
  },
  noticeCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: CampusColors.mustardSoft,
    borderRadius: 16,
    padding: 16,
    marginBottom: 24,
  },
  noticeEmoji: {
    fontSize: 28,
    marginRight: 12,
  },
  noticeDetails: {
    flex: 1,
  },
  noticeTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: CampusColors.navy,
  },
  noticeText: {
    fontSize: 13,
    lineHeight: 19,
    color: CampusColors.ink,
    marginTop: 4,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: CampusColors.ink,
  },
  sectionIntro: {
    fontSize: 14,
    lineHeight: 21,
    color: CampusColors.inkMuted,
    marginTop: 6,
  },
  statusArea: {
    marginTop: 16,
    marginBottom: 12,
  },
  categoryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -6,
    marginTop: 16,
  },
  categoryCell: {
    width: '33.333%',
    paddingHorizontal: 6,
    marginBottom: 12,
  },
  timingRow: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 12,
  },
  timingTile: {
    flex: 1,
    backgroundColor: CampusColors.card,
    borderWidth: 1,
    borderColor: CampusColors.border,
    borderRadius: 14,
    padding: 14,
  },
  timingLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: CampusColors.inkMuted,
    textTransform: 'uppercase',
    letterSpacing: 0.6,
  },
  timingValue: {
    fontSize: 15,
    fontWeight: '700',
    color: CampusColors.navy,
    marginTop: 4,
  },
});
