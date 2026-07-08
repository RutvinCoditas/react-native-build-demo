import React from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity, Platform } from 'react-native';

interface Props {
  onBack: () => void;
}

export default function BuildDetailsScreen({ onBack }: Props) {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={onBack}>
          <Text style={styles.backBtnText}>← Run Summary</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Build Details</Text>
        <View style={{ width: 80 }} /> 
      </View>

      <ScrollView style={styles.body} contentContainerStyle={{ paddingBottom: 40 }}>
        <View style={styles.metaCard}>
          <Text style={styles.metaHeader}>Active Job: Android Bundle Signing</Text>
          <Text style={styles.metaCommit}>Commit: ef72a0c · fix(ui): adjusted spacing</Text>
          <View style={styles.progressRow}>
            <View style={styles.progressBarActive} />
            <View style={styles.progressBarEmpty} />
          </View>
        </View>

        <Text style={styles.consoleHeader}>Live Logs</Text>
        <View style={styles.consoleContainer}>
          <Text style={styles.consoleLine}>[00:01:23] $ yarn install</Text>
          <Text style={styles.consoleLine}>[00:02:11] Resolution matching complete.</Text>
          <Text style={styles.consoleLine}>[00:03:02] $ react-native bundle --platform android...</Text>
          <Text style={styles.consoleLine}>[00:04:15] transform tasks [981/1012] 96% complete</Text>
          <Text style={styles.consoleHighlight}>[00:04:30] Running gradle daemon assembly...</Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F172A', // Dark professional terminal theme
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 20,
    paddingBottom: 16,
    backgroundColor: '#1E293B',
  },
  backBtn: {
    paddingVertical: 6,
  },
  backBtnText: {
    color: '#38BDF8',
    fontSize: 14,
    fontWeight: '600',
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
  body: {
    padding: 20,
  },
  metaCard: {
    backgroundColor: '#1E293B',
    padding: 16,
    borderRadius: 12,
    marginBottom: 24,
  },
  metaHeader: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '600',
  },
  metaCommit: {
    color: '#94A3B8',
    fontSize: 13,
    marginTop: 4,
    fontFamily: Platform.OS === 'ios' ? 'Menlo' : 'monospace',
  },
  progressRow: {
    flexDirection: 'row',
    height: 6,
    backgroundColor: '#334155',
    borderRadius: 3,
    marginTop: 16,
    overflow: 'hidden',
  },
  progressBarActive: {
    flex: 0.75,
    backgroundColor: '#38BDF8',
  },
  progressBarEmpty: {
    flex: 0.25,
  },
  consoleHeader: {
    color: '#94A3B8',
    fontSize: 13,
    fontWeight: '600',
    textTransform: 'uppercase',
    marginBottom: 8,
    letterSpacing: 0.5,
  },
  consoleContainer: {
    backgroundColor: '#020617',
    borderRadius: 8,
    padding: 14,
    borderWidth: 1,
    borderColor: '#334155',
  },
  consoleLine: {
    color: '#CBD5E1',
    fontSize: 12,
    fontFamily: Platform.OS === 'ios' ? 'Menlo' : 'monospace',
    marginBottom: 6,
    lineHeight: 18,
  },
  consoleHighlight: {
    color: '#38BDF8',
    fontSize: 12,
    fontFamily: Platform.OS === 'ios' ? 'Menlo' : 'monospace',
    fontWeight: '600',
  },
});