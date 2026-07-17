import React, {useEffect, useState} from 'react';
import {ActivityIndicator, StyleSheet, View} from 'react-native';
import {Button, Card, Text} from 'react-native-paper';

const PRODUCT_DETAIL_URL = 'https://dummyjson.com/products/2';

const ProductDetail = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadProduct = async () => {
    try {
      setLoading(true);
      setError('');

      const response = await fetch(PRODUCT_DETAIL_URL);

      if (!response.ok) {
        throw new Error('Network response was not ok');
      }

      const result = await response.json();
      setData(result);
    } catch (err) {
      console.error('Error fetching data:', err);
      setError('Cannot load product detail.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProduct();
  }, []);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
        <Text>Loading product detail...</Text>
      </View>
    );
  }

  if (error || !data) {
    return (
      <View style={styles.center}>
        <Text style={styles.error}>{error || 'Product not found.'}</Text>
        <Button mode="contained" onPress={loadProduct}>
          Retry
        </Button>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text variant="headlineSmall" style={styles.screenTitle}>
        Product Detail
      </Text>

      <Card>
        <Card.Cover source={{uri: data.thumbnail || data.images?.[0]}} />

        <Card.Content style={styles.cardContent}>
          <Text variant="headlineMedium">Title: {data.title}</Text>
          <Text>Description: {data.description}</Text>
          <Text>Price: ${data.price}</Text>
          <Text>Discount: {data.discountPercentage}%</Text>
          <Text>Rating: {data.rating} stars</Text>
          <Text>Stock: {data.stock} units</Text>
          <Text>Brand: {data.brand || 'N/A'}</Text>
          <Text>Category: {data.category}</Text>
        </Card.Content>

        <Card.Actions>
          <Button mode="contained" onPress={() => {}}>
            Delete
          </Button>
          <Button mode="contained" onPress={() => {}}>
            Cancel
          </Button>
        </Card.Actions>
      </Card>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
    padding: 12,
  },
  screenTitle: {
    marginBottom: 10,
    fontWeight: 'bold',
  },
  cardContent: {
    paddingTop: 14,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 10,
  },
  error: {
    color: 'red',
    marginBottom: 8,
  },
});

export default ProductDetail;
