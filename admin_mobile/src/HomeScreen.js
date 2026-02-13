import React, { useEffect, useState, useCallback } from 'react';
import { View, Text, FlatList, Image, StyleSheet, ActivityIndicator, TouchableOpacity, ScrollView } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import axios from 'axios';
import { API_URL, UPLOAD_URL } from './config';

const HomeScreen = () => {
    const [products, setProducts] = useState([]);
    const [filteredProducts, setFilteredProducts] = useState([]);
    const [categories, setCategories] = useState(['All']);
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [loading, setLoading] = useState(true);

    const fetchProducts = async () => {
        try {
            const { data } = await axios.get(`${API_URL}/products`);
            setProducts(data);

            // Extract unique categories
            const uniqueCategories = ['All', ...new Set(data.map(item => item.category))];
            setCategories(uniqueCategories);
            // Re-apply filter
            if (selectedCategory === 'All') {
                setFilteredProducts(data);
            } else {
                setFilteredProducts(data.filter(item => item.category === selectedCategory));
            }
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    useFocusEffect(
        useCallback(() => {
            fetchProducts();
        }, [selectedCategory]) // Refresh when screen is focused
    );

    useEffect(() => {
        if (selectedCategory === 'All') {
            setFilteredProducts(products);
        } else {
            setFilteredProducts(products.filter(item => item.category === selectedCategory));
        }
    }, [selectedCategory, products]);

    const renderCategoryItem = (category) => (
        <TouchableOpacity
            key={category}
            style={[styles.categoryItem, selectedCategory === category && styles.categoryItemActive]}
            onPress={() => setSelectedCategory(category)}
        >
            <Text style={[styles.categoryText, selectedCategory === category && styles.categoryTextActive]}>
                {category}
            </Text>
        </TouchableOpacity>
    );

    const renderProductItem = ({ item }) => {
        const imageUrl = item.image.startsWith('/uploads') ? `${UPLOAD_URL}${item.image}` : item.image;

        return (
            <View style={styles.card}>
                <Image source={{ uri: imageUrl }} style={styles.image} />
                <View style={styles.info}>
                    <Text style={styles.name} numberOfLines={1}>{item.name}</Text>
                    <Text style={styles.price}>₹{item.price}</Text>
                    <Text style={[styles.stock, item.countInStock > 0 ? styles.inStock : styles.outStock]}>
                        {item.countInStock > 0 ? `Stock: ${item.countInStock}` : 'Out of Stock'}
                    </Text>
                </View>
            </View>
        );
    };

    if (loading) {
        return <ActivityIndicator size="large" color="#001F3F" style={styles.loader} />;
    }

    return (
        <View style={styles.container}>
            {/* Top Bar - Categories */}
            <View style={styles.topBar}>
                <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={styles.topBarContent}
                >
                    {categories.map(renderCategoryItem)}
                </ScrollView>
            </View>

            {/* Main Content - Product Grid */}
            <View style={styles.mainContent}>
                <Text style={styles.headerTitle}>{selectedCategory} Products</Text>
                <FlatList
                    data={filteredProducts}
                    keyExtractor={(item) => item._id}
                    renderItem={renderProductItem}
                    numColumns={2}
                    contentContainerStyle={styles.gridContent}
                    columnWrapperStyle={styles.rowWrapper}
                />
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F4F4F4',
    },
    loader: {
        flex: 1,
        justifyContent: 'center',
    },
    // Top Bar Styles
    topBar: {
        backgroundColor: '#fff',
        paddingVertical: 10,
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
    },
    topBarContent: {
        paddingHorizontal: 10,
        alignItems: 'center',
    },
    categoryItem: {
        paddingVertical: 8,
        paddingHorizontal: 20,
        borderRadius: 20,
        backgroundColor: '#f0f0f0',
        marginRight: 10,
    },
    categoryItemActive: {
        backgroundColor: '#001F3F',
    },
    categoryText: {
        fontSize: 14,
        color: '#333',
        fontWeight: '600',
    },
    categoryTextActive: {
        color: '#fff',
    },
    // Main Content Styles
    mainContent: {
        flex: 1,
        padding: 10,
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#001F3F',
        marginBottom: 10,
        marginLeft: 5,
    },
    gridContent: {
        paddingBottom: 20,
    },
    rowWrapper: {
        justifyContent: 'space-between',
    },
    card: {
        backgroundColor: '#fff',
        borderRadius: 8,
        padding: 10,
        marginBottom: 15,
        width: '48%',
        elevation: 3,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
    },
    image: {
        width: '100%',
        height: 120,
        borderRadius: 4,
        resizeMode: 'cover',
    },
    info: {
        marginTop: 10,
    },
    name: {
        fontSize: 14,
        fontWeight: 'bold',
        color: '#333',
    },
    price: {
        fontSize: 14,
        color: '#666',
        marginTop: 4,
    },
    stock: {
        fontSize: 12,
        marginTop: 4,
        fontWeight: '600',
    },
    inStock: {
        color: 'green',
    },
    outStock: {
        color: 'red',
    },
});

export default HomeScreen;
