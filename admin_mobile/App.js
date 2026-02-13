import 'react-native-gesture-handler';
import React, { useState } from 'react';
import { StyleSheet, SafeAreaView, Platform, StatusBar } from 'react-native';
import AppNavigator from './src/navigation/AppNavigator';

export default function App() {
    const [user, setUser] = useState(null);

    const handleLogin = (userData) => {
        setUser(userData);
    };

    const handleLogout = () => {
        setUser(null);
    };

    return (
        <SafeAreaView style={styles.container}>
            {Platform.OS === 'android' && <StatusBar barStyle="light-content" backgroundColor="#001F3F" />}
            <AppNavigator user={user} onLogin={handleLogin} onLogout={handleLogout} />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#001F3F',
        paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
    },
});
