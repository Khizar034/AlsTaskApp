// components/AgendaListSkeleton.tsx
import React from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import SkeletonPlaceholder from 'react-native-skeleton-placeholder';

const { width } = Dimensions.get('window');

const SkeletonItem: React.FC = () => (
  <SkeletonPlaceholder>
    <View style={styles.card}>
      <View style={styles.avatar} />
      <View style={{ flex: 1 }}>
        <View style={styles.line} />
        <View style={[styles.line, { width: '60%' }]} />
      </View>
    </View>
  </SkeletonPlaceholder>
);

interface AgendaListSkeletonProps {
  count?: number;
}

const AgendaListSkeleton: React.FC<AgendaListSkeletonProps> = ({ count = 6 }) => (
  <View>
    {[...Array(count)].map((_, i) => (
      <SkeletonItem key={i} />
    ))}
  </View>
);

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 12,
    marginHorizontal: 8,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    marginRight: 16,
  },
  line: {
    height: 16,
    borderRadius: 8,
    marginBottom: 6,
    width: width * 0.5,
  },
});

export default AgendaListSkeleton;
