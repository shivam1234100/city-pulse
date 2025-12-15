import React from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS, SHADOWS } from '../../constants/theme';
import { Alert } from '../../models/types';

// Hardcoded alerts for demonstration
const ALERTS: Alert[] = [
    {
        id: '1',
        title: 'Heavy Rain Warning',
        message: 'Continuous heavy rain expected for the next 4 hours. Avoid low-lying areas.',
        severity: 'high',
        timestamp: '2025-12-15 18:30',
    },
    {
        id: '2',
        title: 'Traffic Congestion',
        message: 'Severe traffic jam on Main Street due to accident.',
        severity: 'medium',
        timestamp: '2025-12-15 19:15',
    },
    {
        id: '3',
        title: 'System Maintenance',
        message: 'City power grid maintenance scheduled for tomorrow (2 AM - 4 AM).',
        severity: 'low',
        timestamp: '2025-12-15 10:00',
    },
];

export default function EmergencyScreen() {
    const getSeverityColor = (severity: string) => {
        switch (severity) {
            case 'critical': return '#DC2626'; // Dark Red
            case 'high': return '#EF4444'; // Red
            case 'medium': return '#F59E0B'; // Amber
            case 'low': return '#3B82F6'; // Blue
            default: return COLORS.text;
        }
    };

    const renderItem = ({ item }: { item: Alert }) => (
        <View style={[styles.card, { borderLeftColor: getSeverityColor(item.severity) }]}>
            <View style={styles.cardHeader}>
                <Text style={[styles.alertTitle, { color: getSeverityColor(item.severity) }]}>
                    {item.title}
                </Text>
                <Text style={styles.timestamp}>{item.timestamp}</Text>
            </View>
            <Text style={styles.message}>{item.message}</Text>
            <View style={styles.badge}>
                <Text style={styles.badgeText}>{item.severity.toUpperCase()}</Text>
            </View>
        </View>
    );

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.headerTitle}>Emergency Alerts</Text>
            </View>
            <FlatList
                data={ALERTS}
                renderItem={renderItem}
                keyExtractor={(item) => item.id}
                contentContainerStyle={styles.listContent}
            />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
    header: {
        padding: 20,
        backgroundColor: COLORS.error,
    },
    headerTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        color: COLORS.white,
    },
    listContent: {
        padding: 20,
    },
    card: {
        backgroundColor: COLORS.card,
        borderRadius: 12,
        padding: 16,
        marginBottom: 16,
        borderLeftWidth: 6,
        ...SHADOWS.small,
    },
    cardHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 8,
    },
    alertTitle: {
        fontSize: 18,
        fontWeight: '700',
        flex: 1,
    },
    timestamp: {
        fontSize: 12,
        color: COLORS.subtext,
    },
    message: {
        fontSize: 14,
        color: COLORS.text,
        lineHeight: 20,
        marginBottom: 12,
    },
    badge: {
        alignSelf: 'flex-start',
        backgroundColor: '#F1F5F9',
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 4,
    },
    badgeText: {
        fontSize: 10,
        fontWeight: 'bold',
        color: COLORS.subtext,
    }
});
