import React, { useState } from 'react';
import { View, Text, TextInput, ScrollView, TouchableOpacity, StyleSheet, Alert, ActivityIndicator, Image, Platform } from 'react-native';
import axios from 'axios';
import * as ImagePicker from 'expo-image-picker';
import { API_URL } from './config';

const categories = ['New Arrivals', 'Linen', 'Corduroy', 'Streetwear', 'Other'];

const AddProductScreen = ({ user }) => {
    const [name, setName] = useState('');
    const [image, setImage] = useState(null); // Stores the local URI of the selected image
    const [categoryImage, setCategoryImage] = useState(null); // New state for category image
    const [uploading, setUploading] = useState(false);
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

    const pickImage = async () => {
        let result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ImagePicker.MediaTypeOptions.Images,
            allowsEditing: true,
            aspect: [4, 3],
            quality: 1,
        });

        if (!result.canceled) {
            setImage(result.assets[0].uri);
        }
    };

    const pickCategoryImage = async () => {
        let result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ImagePicker.MediaTypeOptions.Images,
            allowsEditing: true,
            aspect: [1, 1], // Square aspect ratio for category circles
            quality: 1,
        });

        if (!result.canceled) {
            setCategoryImage(result.assets[0].uri);
        }
    };

    const handleCreate = async () => {
        if (!name || !image || !mrp || !description) {
            Alert.alert('Error', 'Please fill required fields (including image)');
            return;
        }

        const typeToSave = selectedCategory === 'Other' ? customCategory : selectedCategory;

        setLoading(true);
        try {
            // Helper to upload a single image
            const uploadSingleImage = async (uri) => {
                const formData = new FormData();
                if (Platform.OS === 'web') {
                    const res = await fetch(uri);
                    const blob = await res.blob();
                    formData.append('image', blob, 'image.jpg');
                } else {
                    formData.append('image', {
                        uri: uri,
                        name: 'image.jpg',
                        type: 'image/jpeg',
                    });
                }

                const uploadConfig = {
                    headers: {
                        'Content-Type': 'multipart/form-data',
                    },
                };

                const { data } = await axios.post(`${API_URL}/upload`, formData, uploadConfig);
                return `${API_URL.replace('/api', '')}${data}`;
            };

            // 1. Upload Product Image
            setUploading(true);
            const imageUrl = await uploadSingleImage(image);

            // 2. Upload Category Image (only if 'Other' is selected and image is picked)
            let categoryImageUrl = '';
            if (selectedCategory === 'Other' && categoryImage) {
                categoryImageUrl = await uploadSingleImage(categoryImage);
            }

            setUploading(false);

            // 3. Create Product
            const config = {
                headers: {
                    Authorization: `Bearer ${user.token}`,
                },
            };

            await axios.post(
                `${API_URL}/products`,
                {
                    name,
                    image: imageUrl,
                    categoryImage: categoryImageUrl, // Send this to backend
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
            setImage(null);
            setCategoryImage(null);
            setCustomCategory('');
            setMrp('');
            setDiscount('');
            setDescription('');
        } catch (error) {
            console.error(error);
            Alert.alert('Error', error.response?.data?.message || 'Failed to create product');
        } finally {
            setLoading(false);
            setUploading(false);
        }
    };

    return (
        <View style={styles.mainContainer}>
            <ScrollView contentContainerStyle={styles.scrollContent}>
                <Text style={styles.sectionTitle}>Product Details</Text>

                <Text style={styles.label}>Product Name</Text>
                <TextInput style={styles.input} value={name} onChangeText={setName} placeholder="e.g. Red Linen Shirt" />

                <Text style={styles.label}>Product Image</Text>
                <TouchableOpacity onPress={pickImage} style={styles.imagePicker}>
                    {image ? (
                        <Image source={{ uri: image }} style={styles.imagePreview} />
                    ) : (
                        <Text style={styles.imagePickerText}>+ Upload Image</Text>
                    )}
                </TouchableOpacity>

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

                    <Text style={styles.label}>Category Image (Optional - for Client Home)</Text>
                    <TouchableOpacity onPress={pickCategoryImage} style={styles.imagePicker}>
                        {categoryImage ? (
                            <Image source={{ uri: categoryImage }} style={styles.imagePreview} />
                        ) : (
                            <Text style={styles.imagePickerText}>+ Upload Category Image</Text>
                        )}
                    </TouchableOpacity>
                    </>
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

            <TouchableOpacity style={styles.createButton} onPress={handleCreate} disabled={loading || uploading}>
                {loading || uploading ? <ActivityIndicator color="#fff" /> : <Text style={styles.createButtonText}>Post Product</Text>}
            </TouchableOpacity>
        </ScrollView>
        </View >
    );
};

const styles = StyleSheet.create({
    mainContainer: {
        flex: 1,
        backgroundColor: '#F4F4F4',
    },
    scrollContent: {
        padding: 20,
    },
    sectionTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        marginBottom: 20,
        color: '#001F3F',
    },
    label: {
        fontSize: 14,
        color: '#333',
        marginBottom: 5,
        marginTop: 10,
        fontWeight: '600',
    },
    input: {
        backgroundColor: '#fff',
        borderWidth: 1,
        borderColor: '#ddd',
        borderRadius: 8,
        padding: 12,
        fontSize: 16,
    },
    imagePicker: {
        backgroundColor: '#e0e0e0',
        height: 150,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#ccc',
        borderStyle: 'dashed',
    },
    imagePickerText: {
        color: '#666',
        fontSize: 16,
        fontWeight: 'bold',
    },
    imagePreview: {
        width: '100%',
        height: '100%',
        borderRadius: 8,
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
        backgroundColor: '#e0e0e0',
    },
    catChipActive: {
        backgroundColor: '#001F3F',
    },
    catText: {
        color: '#333',
        fontSize: 14,
    },
    catTextActive: {
        color: '#fff',
    },
    priceBox: {
        backgroundColor: '#fff',
        padding: 15,
        borderRadius: 8,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#001F3F',
    },
    priceText: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#001F3F',
    },
    createButton: {
        backgroundColor: '#001F3F',
        padding: 18,
        borderRadius: 8,
        alignItems: 'center',
        marginTop: 30,
        marginBottom: 50,
        elevation: 5,
    },
    createButtonText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: 'bold',
    },
});

export default AddProductScreen;
