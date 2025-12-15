import React from 'react';
import { View, StyleSheet, ActivityIndicator } from 'react-native';
import { WebView } from 'react-native-webview';
import { RouteProp, useRoute } from '@react-navigation/native';
import { COLORS } from '../../constants/theme';

type RootStackParamList = {
    Article: { url: string };
};

type ArticleScreenRouteProp = RouteProp<RootStackParamList, 'Article'>;

export default function ArticleScreen() {
    const route = useRoute<ArticleScreenRouteProp>();
    const { url } = route.params;

    return (
        <View style={styles.container}>
            <WebView
                source={{ uri: url }}
                startInLoadingState={true}
                renderLoading={() => (
                    <View style={styles.loadingContainer}>
                        <ActivityIndicator size="large" color={COLORS.primary} />
                    </View>
                )}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
    loadingContainer: {
        position: 'absolute',
        height: '100%',
        width: '100%',
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: COLORS.background,
    },
});
