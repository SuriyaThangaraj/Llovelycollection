import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const OrdersScreen = () => {
    return (
        <View style={styles.container}>
            <Text style={styles.text}>Orders Screen</Text>
            <Text style={styles.subtext}>Coming Soon...</Text>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#F4F4F4',
    },
    text: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#001F3F',
    },
    subtext: {
        fontSize: 16,
        color: '#666',
        marginTop: 10,
    },
});

export default OrdersScreen;
