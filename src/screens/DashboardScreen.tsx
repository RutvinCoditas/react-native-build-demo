import React from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity, FlatList } from 'react-native';
import { ScreenType, BuildLog } from '../types/types';

interface Props {
  onNavigate: (screen: ScreenType) => void;
}

const MOCK_PIPELINES: BuildLog[] = [
  { id: '1', step: 'iOS IPA Production Build', status: 'success', timestamp: '2 mins ago' },
  { id: '2', step: 'Android Bundle Signing', status: 'running', timestamp: 'In Progress' },
  { id: '3', step: 'Webpack Web Deployment', status: 'failed', timestamp: '1 hour ago' },
];

export default function DashboardScreen({ onNavigate }: Props) {
  const renderPipelineItem = ({ item }: { item: BuildLog }) => (
    <TouchableOpacity 
      style={styles.pipelineCard} 
      onPress={() => onNavigate('BuildDetails')}
    >
      <View style={styles.pipelineInfo}>
        <Text style={styles.pipelineName}>{item.step}</Text>
        <Text style={styles.pipelineTime}>{item.timestamp}</Text>
      </View>
      <View style={[
        styles.statusBadge, 
        item.status === 'success' && styles.badgeSuccess,
        item.status === 'running' && styles.badgeRunning,
        item.status === 'failed' && styles.badgeFailed,
      ]}>
        <Text style={[
          styles.badgeText,
          item.status === 'success' && styles.textSuccess,
          item.status === 'running' && styles.textRunning,
          item.status === 'failed' && styles.textFailed,
        ]}>
          {item.status.toUpperCase()}
        </Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Pipeline Systems</Text>
          <Text style={styles.headerSubtitle}>Project: EnterpriseMobile-RN</Text>
        </View>
        <TouchableOpacity style={styles.logoutBtn} onPress={() => onNavigate('Login')}>
          <Text style={styles.logoutText}>Exit</Text>
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} style={styles.scrollBody}>
        {/* Metric Grid */}
        <View style={styles.grid}>
          <View style={styles.gridCard}>
            <Text style={styles.gridLabel}>Success Rate</Text>
            <Text style={styles.gridValue}>98.4%</Text>
          </View>
          <View style={styles.gridCard}>
            <Text style={styles.gridLabel}>Avg Build Time</Text>
            <Text style={styles.gridValue}>4m 12s</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Recent Automated Jobs</Text>
        
        <FlatList
          data={MOCK_PIPELINES}
          keyExtractor={(item) => item.id}
          renderItem={renderPipelineItem}
          scrollEnabled={false} // nested inside ScrollView safely
        />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F6F9',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 24,
    paddingBottom: 16,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderColor: '#E2E8F0',
  },
  greeting: {
    fontSize: 20,
    fontWeight: '700',
    color: '#0F172A',
  },
  headerSubtitle: {
    fontSize: 13,
    color: '#64748B',
    marginTop: 2,
  },
  logoutBtn: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
    backgroundColor: '#FEE2E2',
  },
  logoutText: {
    color: '#EF4444',
    fontSize: 12,
    fontWeight: '600',
  },
  scrollBody: {
    padding: 20,
  },
  grid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  gridCard: {
    flex: 0.48,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  gridLabel: {
    fontSize: 12,
    color: '#64748B',
    fontWeight: '500',
    marginBottom: 4,
  },
  gridValue: {
    fontSize: 20,
    fontWeight: '700',
    color: '#0F172A',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#334155',
    marginBottom: 12,
  },
  pipelineCard: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  pipelineInfo: {
    flex: 0.7,
  },
  pipelineName: {
    fontSize: 15,
    fontWeight: '600',
    color: '#0F172A',
  },
  pipelineTime: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 4,
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  badgeSuccess: { backgroundColor: '#DCFCE7' },
  badgeRunning: { backgroundColor: '#DBEAFE' },
  badgeFailed: { backgroundColor: '#FEE2E2' },
  badgeText: {
    fontSize: 11,
    fontWeight: '700',
  },
  textSuccess: { color: '#15803D' },
  textRunning: { color: '#1D4ED8' },
  textFailed: { color: '#B91C1C' },
});