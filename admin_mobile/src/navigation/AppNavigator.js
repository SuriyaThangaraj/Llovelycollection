import React from 'react';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { NavigationContainer } from '@react-navigation/native';
import HomeScreen from '../HomeScreen';
import AddProductScreen from '../AddProductScreen';
import OrdersScreen from '../OrdersScreen';
import LoginScreen from '../LoginScreen';

const Drawer = createDrawerNavigator();

const AppNavigator = ({ user, onLogin, onLogout }) => {
    if (!user) {
        return <LoginScreen onLogin={onLogin} />;
    }

    return (
        <NavigationContainer>
            <Drawer.Navigator
                initialRouteName="Home"
                screenOptions={{
                    headerStyle: { backgroundColor: '#001F3F' },
                    headerTintColor: '#fff',
                    drawerActiveBackgroundColor: '#001F3F',
                    drawerActiveTintColor: '#fff',
                    drawerInactiveTintColor: '#333',
                }}
            >
                <Drawer.Screen name="Home" component={HomeScreen} />
                <Drawer.Screen name="Add Item">
                    {(props) => <AddProductScreen {...props} user={user} />}
                </Drawer.Screen>
                <Drawer.Screen name="Orders" component={OrdersScreen} />
            </Drawer.Navigator>
        </NavigationContainer>
    );
};

export default AppNavigator;
