import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, ImageBackground, Dimensions, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { COLORS, SHADOWS } from '../../constants/theme';
import { CITIES, City } from '../../models/types';
import { StackNavigationProp } from '@react-navigation/stack';
import { LinearGradient } from 'expo-linear-gradient';

type RootStackParamList = {
    NewsFeed: { city: string };
};

type NavigationProp = StackNavigationProp<RootStackParamList, 'NewsFeed'>;

const { width } = Dimensions.get('window');
const CARD_WIDTH = width * 0.85; // Large cards

export default function CitySelectionScreen() {
    const navigation = useNavigation<NavigationProp>();

    const handleCitySelect = (city: string) => {
        navigation.navigate('NewsFeed', { city });
    };

    const renderItem = ({ item }: { item: City }) => (
        <TouchableOpacity
            activeOpacity={0.9}
            onPress={() => handleCitySelect(item.query)}
            style={styles.cardContainer}
        >
            <ImageBackground
                source={{ uri: item.image }}
                style={styles.cardImage}
                imageStyle={{ borderRadius: 24 }}
            >
                <LinearGradient
                    colors={['transparent', 'rgba(0,0,0,0.8)']}
                    style={styles.gradientOverlay}
                >
                    <Text style={styles.cityName}>{item.name}</Text>
                    <View style={styles.decorationLine} />
                    <Text style={styles.tapText}>Tap to explore</Text>
                </LinearGradient>
            </ImageBackground>
        </TouchableOpacity>
    );

    return (
        <View style={styles.container}>
            <StatusBar barStyle="light-content" backgroundColor={COLORS.primary} />
            <SafeAreaView style={styles.safeArea}>
                <View style={styles.header}>
                    <Text style={styles.welcomeText}>Welcome to</Text>
                    <Text style={styles.appTitle}>City Pulse</Text>
                    <Text style={styles.subtitle}>Discover the heartbeat of your favorite cities.</Text>
                </View>

                <FlatList
                    data={CITIES}
                    renderItem={renderItem}
                    keyExtractor={(item) => item.name}
                    contentContainerStyle={styles.listContent}
                    showsVerticalScrollIndicator={false}
                    snapToAlignment="start"
                    decelerationRate="fast"
                />
            </SafeAreaView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background, // Fallback
    },
    safeArea: {
        flex: 1,
    },
    header: {
        paddingHorizontal: 24,
        paddingTop: 20,
        paddingBottom: 20,
    },
    welcomeText: {
        fontSize: 18,
        color: COLORS.subtext,
        fontWeight: '500',
    },
    appTitle: {
        fontSize: 42,
        fontWeight: '800',
        color: COLORS.primary,
        letterSpacing: -1,
    },
    subtitle: {
        fontSize: 16,
        color: '#64748B',
        marginTop: 8,
        lineHeight: 24,
    },
    listContent: {
        paddingHorizontal: 24,
        paddingBottom: 40,
        gap: 20,
    },
    cardContainer: {
        height: 200,
        borderRadius: 24,
        ...SHADOWS.medium,
        backgroundColor: COLORS.card,
    },
    cardImage: {
        width: '100%',
        height: '100%',
        justifyContent: 'flex-end',
    },
    gradientOverlay: {
        padding: 24,
        borderRadius: 24,
        height: '100%',
        justifyContent: 'flex-end',
    },
    cityName: {
        fontSize: 32,
        fontWeight: 'bold',
        color: 'white',
        textShadowColor: 'rgba(0, 0, 0, 0.3)',
        textShadowOffset: { width: 0, height: 2 },
        textShadowRadius: 4,
    },
    decorationLine: {
        width: 40,
        height: 4,
        backgroundColor: COLORS.primary,
        borderRadius: 2,
        marginTop: 8,
        marginBottom: 8,
    },
    tapText: {
        color: '#CBD5E1',
        fontSize: 14,
        fontWeight: '500',
    },
});
