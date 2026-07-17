import React, {useState} from 'react';
import {Alert, ScrollView, StyleSheet, View} from 'react-native';
import {Button, Text, TextInput} from 'react-native-paper';

const ADD_PRODUCT_URL = 'https://dummyjson.com/products/add';

const ProductAdd = () => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [discountPercentage, setDiscountPercentage] = useState('');
  const [rating, setRating] = useState('');
  const [stock, setStock] = useState('');
  const [brand, setBrand] = useState('');
  const [category, setCategory] = useState('');
  const [images, setImages] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const clearForm = () => {
    setTitle('');
    setDescription('');
    setPrice('');
    setDiscountPercentage('');
    setRating('');
    setStock('');
    setBrand('');
    setCategory('');
    setImages('');
  };

  const handleSubmit = async () => {
    if (!title.trim()) {
      Alert.alert('Validation', 'Please enter the product title.');
      return;
    }

    try {
      setSubmitting(true);

      const response = await fetch(ADD_PRODUCT_URL, {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
          title: title.trim(),
          description: description.trim(),
          price: Number(price) || 0,
          discountPercentage: Number(discountPercentage) || 0,
          rating: Number(rating) || 0,
          stock: Number(stock) || 0,
          brand: brand.trim(),
          category: category.trim(),
          images: images.trim() ? [images.trim()] : [],
        }),
      });

      if (!response.ok) {
        throw new Error('Add product request failed');
      }

      const result = await response.json();
      console.log('Added product:', result);

      Alert.alert('Success', 'Add successful');
      clearForm();
    } catch (err) {
      console.error('Error adding product:', err);
      Alert.alert('Error', 'Cannot add product. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled">
      <Text variant="headlineSmall" style={styles.screenTitle}>
        Add a Product
      </Text>

      <TextInput
        label="Title"
        placeholder="Enter title"
        value={title}
        onChangeText={setTitle}
        mode="outlined"
        style={styles.input}
      />

      <TextInput
        label="Description"
        placeholder="Enter description"
        value={description}
        onChangeText={setDescription}
        mode="outlined"
        multiline
        style={styles.input}
      />

      <TextInput
        label="Price"
        placeholder="Enter price"
        value={price}
        onChangeText={setPrice}
        keyboardType="numeric"
        mode="outlined"
        style={styles.input}
      />

      <TextInput
        label="Discount Percentage"
        placeholder="Enter discount percentage"
        value={discountPercentage}
        onChangeText={setDiscountPercentage}
        keyboardType="numeric"
        mode="outlined"
        style={styles.input}
      />

      <TextInput
        label="Rating"
        placeholder="Enter rating"
        value={rating}
        onChangeText={setRating}
        keyboardType="numeric"
        mode="outlined"
        style={styles.input}
      />

      <TextInput
        label="Stock"
        placeholder="Enter stock"
        value={stock}
        onChangeText={setStock}
        keyboardType="numeric"
        mode="outlined"
        style={styles.input}
      />

      <TextInput
        label="Brand"
        placeholder="Enter brand"
        value={brand}
        onChangeText={setBrand}
        mode="outlined"
        style={styles.input}
      />

      <TextInput
        label="Category"
        placeholder="Enter category"
        value={category}
        onChangeText={setCategory}
        mode="outlined"
        style={styles.input}
      />

      <TextInput
        label="Images"
        placeholder="Enter image URL"
        value={images}
        onChangeText={setImages}
        autoCapitalize="none"
        mode="outlined"
        style={styles.input}
      />

      <View style={styles.submitContainer}>
        <Button
          mode="contained"
          loading={submitting}
          disabled={submitting}
          onPress={handleSubmit}>
          Submit
        </Button>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  content: {
    padding: 16,
    paddingBottom: 30,
  },
  screenTitle: {
    marginBottom: 12,
    fontWeight: 'bold',
  },
  input: {
    marginBottom: 10,
    backgroundColor: '#ffffff',
  },
  submitContainer: {
    marginTop: 4,
  },
});

export default ProductAdd;
