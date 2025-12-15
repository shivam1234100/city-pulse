import axios from 'axios';
import { News } from '../models/types';

const API_KEY = '00f26757-451a-4d1a-ad97-1bd4dbaf1084';
const BASE_URL = 'https://eventregistry.org/api/v1/article/getArticles';

const MOCK_NEWS: News[] = [
    {
        title: 'City Launches Smart Traffic System',
        description: 'A new AI-driven traffic management system has been deployed to reduce congestion by 30%.',
        image: 'https://images.unsplash.com/photo-1449824913929-2b3a3e36cd92?w=800&q=80',
        url: 'https://example.com/traffic',
        date: new Date().toISOString(),
        source: 'City Gazette'
    },
    {
        title: 'New Public Park Opens Downtown',
        description: 'The long-awaited central park is now open to the public, featuring sustainable landscaping.',
        image: 'https://images.unsplash.com/photo-1519331379826-fda8feb0c590?w=800&q=80',
        url: 'https://example.com/park',
        date: new Date().toISOString(),
        source: 'Urban Daily'
    },
    {
        title: 'Tech Summit 2025 Announced',
        description: 'Global leaders will gather in the city to discuss the future of smart infrastructure.',
        image: 'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=800&q=80',
        url: 'https://example.com/tech',
        date: new Date().toISOString(),
        source: 'Tech Week'
    },
    {
        title: 'Weather Alert: Heavy Rains Expected',
        description: 'Citizens are advised to carry umbrellas as heavy rainfall is predicted for the weekend.',
        image: 'https://images.unsplash.com/photo-1561484930-998b6a7b22e8?w=800&q=80',
        url: 'https://example.com/weather',
        date: new Date().toISOString(),
        source: 'Weather Channel'
    }
];

export const NewsController = {
    async fetchNews(city: string): Promise<News[]> {
        try {
            console.log(`Fetching news for ${city} from NewsAPI.ai...`);
            // NewsAPI.ai (Event Registry) request
            const response = await axios.get(BASE_URL, {
                params: {
                    apiKey: API_KEY,
                    keyword: city,
                    lang: 'eng',
                    articlesCount: 20,
                    resultType: 'articles',
                    articlesSortBy: 'date',
                },
            });

            // The structure of the response for NewsAPI.ai is roughly:
            // { articles: { results: [...] } }
            if (response.data && response.data.articles && response.data.articles.results) {
                return response.data.articles.results.map((item: any) => ({
                    title: item.title,
                    description: item.body ? item.body.substring(0, 100) + '...' : '', // Body is often long, description might be missing
                    image: item.image,
                    url: item.url,
                    date: item.dateTime,
                    source: item.source ? item.source.title : 'Unknown',
                }));
            }
            return [];
        } catch (error) {
            console.error('Error fetching news from NewsAPI.ai:', error);
            // Fallback to mock data on error so the app is usable
            return MOCK_NEWS;
        }
    },
};
