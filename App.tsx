import 'react-native-gesture-handler';
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { StatusBar } from 'expo-status-bar';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';

import CitySelectionScreen from './src/views/screens/CitySelectionScreen';
import NewsFeedScreen from './src/views/screens/NewsFeedScreen';
import ArticleScreen from './src/views/screens/ArticleScreen';
import BookmarksScreen from './src/views/screens/BookmarksScreen';
import EmergencyScreen from './src/views/screens/EmergencyScreen';
import { COLORS } from './src/constants/theme';

const Stack = createStackNavigator();

export default function App() {
    return (
        <NavigationContainer>
            <StatusBar style="light" />
            <Stack.Navigator
                screenOptions={{
                    headerStyle: { backgroundColor: COLORS.primary },
                    headerTintColor: COLORS.white,
                    headerTitleStyle: { fontWeight: 'bold' },
                }}
                initialRouteName="CitySelection"
            >
                <Stack.Screen
                    name="CitySelection"
                    component={CitySelectionScreen}
                    options={{ title: 'City Pulse' }}
                />
                <Stack.Screen
                    name="NewsFeed"
                    component={NewsFeedScreen}
                    options={({ navigation }) => ({
                        title: 'News Feed',
                        headerRight: () => (
                            <React.Fragment>
                                <TouchableOpacity
                                    onPress={() => navigation.navigate('Bookmarks')}
                                    style={styles.headerBtn}
                                >
                                    <Text style={styles.headerBtnText}>★</Text>
                                </TouchableOpacity>
                                <TouchableOpacity
                                    onPress={() => navigation.navigate('Emergency')}
                                    style={styles.headerBtn}
                                >
                                    <Text style={styles.headerBtnText}>⚠️</Text>
                                </TouchableOpacity>
                            </React.Fragment>
                        ),
                        headerRightContainerStyle: {
                            flexDirection: 'row',
                            paddingRight: 10,
                            gap: 10
                        }
                    })}
                />
                <Stack.Screen name="Article" component={ArticleScreen} options={{ title: 'Article' }} />
                <Stack.Screen name="Bookmarks" component={BookmarksScreen} options={{ title: 'Saved' }} />
                <Stack.Screen
                    name="Emergency"
                    component={EmergencyScreen}
                    options={{
                        title: 'Alerts',
                        headerStyle: { backgroundColor: COLORS.error }
                    }}
                />
            </Stack.Navigator>
        </NavigationContainer>
    );
}

const styles = StyleSheet.create({
    headerBtn: {
        marginRight: 12,
        padding: 4,
    },
    headerBtnText: {
        fontSize: 24,
        color: COLORS.white,
    }
});
