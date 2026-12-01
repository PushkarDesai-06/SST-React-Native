import { ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { BottomTabInset, CampusColors } from '@/constants/theme';

export default function HomeScreen() {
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
          />
        </View>
      </View>

      <ScrollView
        style={styles.body}
        contentContainerStyle={styles.bodyContent}
        showsVerticalScrollIndicator={false}>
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
  timingRow: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 24,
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
