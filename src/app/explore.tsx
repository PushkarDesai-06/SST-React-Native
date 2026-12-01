import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { BottomTabInset, CampusColors } from '@/constants/theme';

type PickupPoint = {
  id: string;
  name: string;
  hours: string;
};

const steps: string[] = [
  'Browse a category from the Home tab.',
  'Check prices and pack sizes for each item.',
  'Collect your essentials at the nearest pickup counter.',
];

const pickupPoints: PickupPoint[] = [
  { id: 'library', name: 'Central Library Block', hours: '8 AM to 11 PM' },
  { id: 'hostel-c', name: 'Hostel C Main Gate', hours: '7 AM to 10 PM' },
  { id: 'sports', name: 'Sports Complex Lobby', hours: '6 AM to 8 PM' },
];

export default function ExploreScreen() {
  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <View style={styles.header}>
        <Text style={styles.title}>Explore CampusStore</Text>
        <Text style={styles.subtitle}>How browsing and pickup work on campus</Text>
      </View>

      <ScrollView
        style={styles.body}
        contentContainerStyle={styles.bodyContent}
        showsVerticalScrollIndicator={false}>
        <Text style={styles.sectionTitle}>How it works</Text>
        {steps.map((step, index) => (
          <View key={step} style={styles.stepRow}>
            <View style={styles.stepNumber}>
              <Text style={styles.stepNumberText}>{index + 1}</Text>
            </View>
            <Text style={styles.stepText}>{step}</Text>
          </View>
        ))}

        <Text style={[styles.sectionTitle, styles.sectionSpacing]}>Pickup counters</Text>
        {pickupPoints.map((point) => (
          <View key={point.id} style={styles.pickupCard}>
            <Text style={styles.pickupName}>📍 {point.name}</Text>
            <Text style={styles.pickupHours}>{point.hours}</Text>
          </View>
        ))}

        <Text style={styles.footnote}>
          CampusStore is a browsing app. Ordering and payments are not part of this version.
        </Text>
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
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    color: CampusColors.onNavy,
  },
  subtitle: {
    fontSize: 14,
    color: CampusColors.onNavyMuted,
    marginTop: 4,
  },
  body: {
    flex: 1,
    backgroundColor: CampusColors.paper,
  },
  bodyContent: {
    padding: 20,
    paddingBottom: BottomTabInset + 32,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: CampusColors.ink,
    marginBottom: 12,
  },
  sectionSpacing: {
    marginTop: 24,
  },
  stepRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  stepNumber: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: CampusColors.mustard,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  stepNumberText: {
    fontSize: 14,
    fontWeight: '800',
    color: CampusColors.navy,
  },
  stepText: {
    flex: 1,
    fontSize: 14,
    lineHeight: 20,
    color: CampusColors.ink,
  },
  pickupCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: CampusColors.card,
    borderWidth: 1,
    borderColor: CampusColors.border,
    borderRadius: 14,
    padding: 14,
    marginBottom: 10,
  },
  pickupName: {
    flex: 1,
    fontSize: 14,
    fontWeight: '600',
    color: CampusColors.ink,
  },
  pickupHours: {
    fontSize: 12,
    color: CampusColors.inkMuted,
    marginLeft: 8,
  },
  footnote: {
    fontSize: 12,
    lineHeight: 18,
    color: CampusColors.inkMuted,
    marginTop: 20,
  },
});
