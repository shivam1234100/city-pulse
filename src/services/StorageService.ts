import AsyncStorage from '@react-native-async-storage/async-storage';
import { News } from '../models/types';

const BOOKMARK_KEY = '@city_pulse_bookmarks';

export const StorageService = {
    async getBookmarks(): Promise<News[]> {
        try {
            const jsonValue = await AsyncStorage.getItem(BOOKMARK_KEY);
            return jsonValue != null ? JSON.parse(jsonValue) : [];
        } catch (e) {
            console.error('Failed to load bookmarks', e);
            return [];
        }
    },

    async addBookmark(article: News): Promise<void> {
        try {
            const bookmarks = await this.getBookmarks();
            const newBookmarks = [...bookmarks, article];
            await AsyncStorage.setItem(BOOKMARK_KEY, JSON.stringify(newBookmarks));
        } catch (e) {
            console.error('Failed to save bookmark', e);
        }
    },

    async removeBookmark(articleUrl: string): Promise<void> {
        try {
            const bookmarks = await this.getBookmarks();
            const newBookmarks = bookmarks.filter((a) => a.url !== articleUrl);
            await AsyncStorage.setItem(BOOKMARK_KEY, JSON.stringify(newBookmarks));
        } catch (e) {
            console.error('Failed to remove bookmark', e);
        }
    },

    async isBookmarked(articleUrl: string): Promise<boolean> {
        const bookmarks = await this.getBookmarks();
        return bookmarks.some((a) => a.url === articleUrl);
    }
};
