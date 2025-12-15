import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, FlatList, Image, TouchableOpacity, ActivityIndicator, RefreshControl } from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
// Controller import
import { NewsController } from '../../controllers/NewsController';
import { StorageService } from '../../services/StorageService';
import { News } from '../../models/types';
import { COLORS, SHADOWS } from '../../constants/theme';
import { StackNavigationProp } from '@react-navigation/stack';

type RootStackParamList = {
    Article: { url: string };
    NewsFeed: { city: string };
};

type NewsFeedRouteProp = RouteProp<RootStackParamList, 'NewsFeed'>;
type NavigationProp = StackNavigationProp<RootStackParamList, 'Article'>;

export default function NewsFeedScreen() {
    const route = useRoute<NewsFeedRouteProp>();
    const navigation = useNavigation<NavigationProp>();
    const { city } = route.params;

    const [news, setNews] = useState<News[]>([]);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [bookmarkedUrls, setBookmarkedUrls] = useState<string[]>([]);

    const loadNews = async () => {
        setLoading(true);
        const data = await NewsController.fetchNews(city);
        setNews(data);
        setLoading(false);
    };

    const loadBookmarks = async () => {
        const saved = await StorageService.getBookmarks();
        setBookmarkedUrls(saved.map(item => item.url));
    };

    const onRefresh = async () => {
        setRefreshing(true);
        await loadNews();
        await loadBookmarks();
        setRefreshing(false);
    };

    useEffect(() => {
        loadNews();
    }, [city]);

    useEffect(() => {
        const unsubscribe = navigation.addListener('focus', () => {
            loadBookmarks();
        });
        return unsubscribe;
    }, [navigation]);

    const toggleBookmark = async (article: News) => {
        const isSaved = bookmarkedUrls.includes(article.url);
        if (isSaved) {
            await StorageService.removeBookmark(article.url);
            setBookmarkedUrls(prev => prev.filter(url => url !== article.url));
        } else {
            await StorageService.addBookmark(article);
            setBookmarkedUrls(prev => [...prev, article.url]);
        }
    };

    const renderItem = ({ item }: { item: News }) => {
        const isBookmarked = bookmarkedUrls.includes(item.url);
        return (
            <View style={styles.card}>
                {item.image ? <Image source={{ uri: item.image }} style={styles.image} /> : null}
                <View style={styles.content}>
                    <Text style={styles.title} numberOfLines={2}>{item.title}</Text>
                    <Text style={styles.description} numberOfLines={3}>{item.description}</Text>
                    <View style={styles.footer}>
                        <Text style={styles.date}>{new Date(item.date).toLocaleDateString()}</Text>
                        <View style={styles.actions}>
                            <TouchableOpacity onPress={() => toggleBookmark(item)} style={styles.iconBtn}>
                                <Text style={{ fontSize: 20 }}>{isBookmarked ? '♥' : '♡'}</Text>
                            </TouchableOpacity>
                            <TouchableOpacity
                                style={styles.readMoreBtn}
                                onPress={() => navigation.navigate('Article', { url: item.url })}
                            >
                                <Text style={styles.readMoreText}>Read More</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </View>
        );
    };

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.headerTitle}>{city} News</Text>
            </View>
            {loading ? (
                <ActivityIndicator size="large" color={COLORS.primary} style={{ marginTop: 50 }} />
            ) : (
                <FlatList
                    data={news}
                    renderItem={renderItem}
                    keyExtractor={(item) => item.url}
                    contentContainerStyle={styles.listContent}
                    refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
                    ListEmptyComponent={<Text style={styles.emptyText}>No news found for {city}</Text>}
                />
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
    header: {
        padding: 20,
        backgroundColor: COLORS.white,
        borderBottomWidth: 1,
        borderBottomColor: '#E2E8F0',
    },
    headerTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        color: COLORS.text,
    },
    listContent: {
        padding: 16,
    },
    card: {
        backgroundColor: COLORS.card,
        borderRadius: 16,
        marginBottom: 20,
        overflow: 'hidden',
        ...SHADOWS.medium,
    },
    image: {
        width: '100%',
        height: 180,
    },
    content: {
        padding: 16,
    },
    title: {
        fontSize: 18,
        fontWeight: '700',
        color: COLORS.text,
        marginBottom: 8,
    },
    description: {
        fontSize: 14,
        color: COLORS.subtext,
        marginBottom: 12,
    },
    footer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: 8,
    },
    date: {
        fontSize: 12,
        color: '#94A3B8',
    },
    actions: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    iconBtn: {
        padding: 8,
    },
    readMoreBtn: {
        backgroundColor: COLORS.primary,
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 20,
    },
    readMoreText: {
        color: COLORS.white,
        fontWeight: '600',
        fontSize: 14,
    },
    emptyText: {
        textAlign: 'center',
        marginTop: 40,
        fontSize: 16,
        color: COLORS.subtext,
    }
});
