import React, { useCallback, useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Image } from 'react-native';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { StorageService } from '../../services/StorageService';
import { News } from '../../models/types';
import { COLORS, SHADOWS } from '../../constants/theme';
import { StackNavigationProp } from '@react-navigation/stack';

type RootStackParamList = {
    Article: { url: string };
};

type NavigationProp = StackNavigationProp<RootStackParamList, 'Article'>;

export default function BookmarksScreen() {
    const navigation = useNavigation<NavigationProp>();
    const [bookmarks, setBookmarks] = useState<News[]>([]);

    const loadBookmarks = async () => {
        const data = await StorageService.getBookmarks();
        setBookmarks(data);
    };

    useFocusEffect(
        useCallback(() => {
            loadBookmarks();
        }, [])
    );

    const removeBookmark = async (url: string) => {
        await StorageService.removeBookmark(url);
        loadBookmarks();
    };

    const renderItem = ({ item }: { item: News }) => (
        <View style={styles.card}>
            <View style={styles.row}>
                {item.image ? <Image source={{ uri: item.image }} style={styles.thumbnail} /> : null}
                <View style={styles.content}>
                    <Text style={styles.title} numberOfLines={2}>{item.title}</Text>
                    <View style={styles.actions}>
                        <TouchableOpacity onPress={() => navigation.navigate('Article', { url: item.url })}>
                            <Text style={styles.linkText}>Read</Text>
                        </TouchableOpacity>
                        <TouchableOpacity onPress={() => removeBookmark(item.url)}>
                            <Text style={styles.removeText}>Remove</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
        </View>
    );

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.headerTitle}>Bookmarks</Text>
            </View>
            <FlatList
                data={bookmarks}
                renderItem={renderItem}
                keyExtractor={(item) => item.url}
                contentContainerStyle={styles.listContent}
                ListEmptyComponent={<Text style={styles.emptyText}>No bookmarks yet.</Text>}
            />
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
        borderRadius: 12,
        marginBottom: 12,
        padding: 12,
        ...SHADOWS.small,
    },
    row: {
        flexDirection: 'row',
        gap: 12,
    },
    thumbnail: {
        width: 80,
        height: 80,
        borderRadius: 8,
        backgroundColor: '#E2E8F0',
    },
    content: {
        flex: 1,
        justifyContent: 'space-between',
    },
    title: {
        fontSize: 16,
        fontWeight: '600',
        color: COLORS.text,
        marginBottom: 4,
    },
    actions: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: 8,
    },
    linkText: {
        color: COLORS.primary,
        fontWeight: '600',
    },
    removeText: {
        color: COLORS.error,
        fontWeight: '600',
    },
    emptyText: {
        textAlign: 'center',
        marginTop: 40,
        color: COLORS.subtext,
        fontSize: 16,
    },
});
