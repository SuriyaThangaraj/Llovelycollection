import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, ScrollView, TouchableOpacity, StyleSheet, Alert, ActivityIndicator } from 'react-native';
import axios from 'axios';
import { API_URL } from './config';

const categories = ['New Arrivals', 'Linen', 'Corduroy', 'Streetwear', 'Other'];

const AddProductScreen = ({ user, onLogout }) => {
    const [name, setName] = useState('');
    const [image, setImage] = useState('');
    const [brand, setBrand] = useState('Lovely Collection');
    const [selectedCategory, setSelectedCategory] = useState(categories[0]);
    const [customCategory, setCustomCategory] = useState('');
    const [description, setDescription] = useState('');
    const [mrp, setMrp] = useState('');
    const [discount, setDiscount] = useState('');
    const [stock, setStock] = useState('10');

    const [loading, setLoading] = useState(false);

    // Calculate Final Price
    const finalPrice = mrp && discount
        ? (parseFloat(mrp) - (parseFloat(mrp) * parseFloat(discount) / 100)).toFixed(2)
        : mrp;

    const handleCreate = async () => {
        if (!name || !image || !mrp || !description) {
            Alert.alert('Error', 'Please fill required fields');
            return;
        }

        const typeToSave = selectedCategory === 'Other' ? customCategory : selectedCategory;

        setLoading(true);
        try {
            const config = {
                headers: {
                    Authorization: `Bearer ${user.token}`,
                },
            };

            await axios.post(
                `${API_URL}/products`,
                {
                    name,
                    image,
                    brand,
                    category: typeToSave,
                    description,
                    mrp: Number(mrp),
                    discount: Number(discount || 0),
                    price: Number(finalPrice),
                    countInStock: Number(stock),
                },
                config
            );

            Alert.alert('Success', 'Product Created Successfully');
            // Reset form
            setName('');
            setMrp('');
            setDiscount('');
            setDescription('');
        } catch (error) {
            Alert.alert('Error', error.response?.data?.message || 'Failed to create product');
        } finally {
            setLoading(false);
        }
    };

    return (
        <View style={styles.mainContainer}>
            <View style={styles.header}>
                <Text style={styles.headerTitle}>Admin Dashboard</Text>
                <TouchableOpacity onPress={onLogout}>
                    <Text style={styles.logoutText}>Logout</Text>
                </TouchableOpacity>
            </View>

            <ScrollView contentContainerStyle={styles.scrollContent}>
                <Text style={styles.sectionTitle}>Add New Product</Text>

                <Text style={styles.label}>Product Name</Text>
                <TextInput style={styles.input} value={name} onChangeText={setName} placeholder="e.g. Red Linen Shirt" />

                <Text style={styles.label}>Image URL</Text>
                <TextInput style={styles.input} value={image} onChangeText={setImage} placeholder="https://..." />

                <Text style={styles.label}>Category (Type)</Text>
                <View style={styles.categoryRow}>
                    {categories.map((cat) => (
                        <TouchableOpacity
                            key={cat}
                            style={[styles.catChip, selectedCategory === cat && styles.catChipActive]}
                            onPress={() => setSelectedCategory(cat)}
                        >
                            <Text style={[styles.catText, selectedCategory === cat && styles.catTextActive]}>{cat}</Text>
                        </TouchableOpacity>
                    ))}
                </View>
                {selectedCategory === 'Other' && (
                    <TextInput
                        style={styles.input}
                        value={customCategory}
                        onChangeText={setCustomCategory}
                        placeholder="Enter custom type"
                    />
                )}

                <View style={styles.row}>
                    <View style={styles.half}>
                        <Text style={styles.label}>MRP (Rate)</Text>
                        <TextInput style={styles.input} value={mrp} onChangeText={setMrp} keyboardType="numeric" placeholder="2000" />
                    </View>
                    <View style={styles.half}>
                        <Text style={styles.label}>Discount (%)</Text>
                        <TextInput style={styles.input} value={discount} onChangeText={setDiscount} keyboardType="numeric" placeholder="10" />
                    </View>
                </View>

                <Text style={styles.label}>Final Selling Price</Text>
                <View style={styles.priceBox}>
                    <Text style={styles.priceText}>₹ {finalPrice || '0'}</Text>
                </View>

                <Text style={styles.label}>Stock Quantity</Text>
                <TextInput style={styles.input} value={stock} onChangeText={setStock} keyboardType="numeric" />

                <Text style={styles.label}>Description</Text>
                <TextInput
                    style={[styles.input, styles.textArea]}
                    value={description}
                    onChangeText={setDescription}
                    multiline
                    numberOfLines={4}
                    placeholder="Product details..."
                />

                <TouchableOpacity style={styles.createButton} onPress={handleCreate} disabled={loading}>
                    {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.createButtonText}>Post Product</Text>}
                </TouchableOpacity>
            </ScrollView>
        </View>
    );
};

const styles = StyleSheet.create({
    mainContainer: {
        flex: 1,
        backgroundColor: '#f8f9fa',
    },
    header: {
        paddingTop: 50,
        paddingBottom: 20,
        paddingHorizontal: 20,
        backgroundColor: '#fff',
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderBottomWidth: 1,
        borderBottomColor: '#eee',
    },
    headerTitle: {
        fontSize: 20,
        fontWeight: 'bold',
    },
    logoutText: {
        color: 'red',
        fontWeight: '600',
    },
    scrollContent: {
        padding: 20,
    },
    sectionTitle: {
        fontSize: 22,
        fontWeight: 'bold',
        marginBottom: 20,
        color: '#333',
    },
    label: {
        fontSize: 14,
        color: '#666',
        marginBottom: 5,
        marginTop: 10,
        fontWeight: '500',
    },
    input: {
        backgroundColor: '#fff',
        borderWidth: 1,
        borderColor: '#ddd',
        borderRadius: 8,
        padding: 12,
        fontSize: 16,
    },
    textArea: {
        height: 100,
        textAlignVertical: 'top',
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    half: {
        width: '48%',
    },
    categoryRow: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 10,
        marginBottom: 10,
    },
    catChip: {
        paddingVertical: 8,
        paddingHorizontal: 16,
        borderRadius: 20,
        backgroundColor: '#e9ecef',
    },
    catChipActive: {
        backgroundColor: '#000',
    },
    catText: {
        color: '#333',
        fontSize: 14,
    },
    catTextActive: {
        color: '#fff',
    },
    priceBox: {
        backgroundColor: '#e8f5e9',
        padding: 15,
        borderRadius: 8,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#c8e6c9',
    },
    priceText: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#2e7d32',
    },
    createButton: {
        backgroundColor: '#000',
        padding: 18,
        borderRadius: 8,
        alignItems: 'center',
        marginTop: 30,
        marginBottom: 30,
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        elevation: 5,
    },
    createButtonText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: 'bold',
    },
});

export default AddProductScreen;
