import React, {useEffect, useState} from 'react';
import {
  ActivityIndicator,
  FlatList,
  Image,
  StyleSheet,
  View,
} from 'react-native';
import {Button, Text} from 'react-native-paper';

const PRODUCTS_URL = 'https://dummyjson.com/products';

const ProductList = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadProducts = async () => {
    try {
      setLoading(true);
      setError('');

      const response = await fetch(PRODUCTS_URL);

      if (!response.ok) {
        throw new Error('Network response was not ok');
      }

      const result = await response.json();
      setData(result.products);
    } catch (err) {
      console.error('Error fetching data:', err);
      setError('Cannot load products. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const renderProduct = ({item}) => {
    const imageUrl = item.thumbnail || item.images?.[0];

    return (
      <View style={styles.productItem}>
        <Image source={{uri: imageUrl}} style={styles.productImage} />

        <View style={styles.productInformation}>
          <Text style={styles.title}>Title: {item.title}</Text>
          <Text>Description: {item.description}</Text>
          <Text>Price: ${item.price}</Text>
          <Text style={styles.discount}>
            Discount: {item.discountPercentage}% off
          </Text>
          <Text>Rating: {item.rating}</Text>
          <Text>Stock: {item.stock}</Text>
          <Text>Brand: {item.brand || 'N/A'}</Text>
          <Text>Category: {item.category}</Text>

          <View style={styles.buttonRow}>
            <Button
              mode="contained"
              compact
              onPress={() => {}}
              style={styles.button}>
              Detail
            </Button>

            <Button
              mode="contained"
              compact
              onPress={() => {}}
              style={styles.button}>
              Add
            </Button>

            <Button
              mode="contained"
              compact
              onPress={() => {}}
              style={styles.button}>
              Delete
            </Button>
          </View>
        </View>
      </View>
    );
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
        <Text>Loading products...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Text style={styles.error}>{error}</Text>
        <Button mode="contained" onPress={loadProducts}>
          Retry
        </Button>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text variant="headlineMedium" style={styles.screenTitle}>
        Product list
      </Text>

      <FlatList
        data={data}
        renderItem={renderProduct}
        keyExtractor={item => item.id.toString()}
        contentContainerStyle={styles.listContent}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  screenTitle: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 8,
    fontWeight: 'bold',
  },
  listContent: {
    paddingBottom: 16,
  },
  productItem: {
    flexDirection: 'row',
    padding: 12,
    marginHorizontal: 10,
    marginVertical: 6,
    borderRadius: 8,
    backgroundColor: '#f8f8f8',
    elevation: 2,
  },
  productImage: {
    width: 100,
    height: 130,
    resizeMode: 'contain',
    marginRight: 12,
    backgroundColor: '#ffffff',
    borderRadius: 6,
  },
  productInformation: {
    flex: 1,
  },
  title: {
    fontWeight: 'bold',
    marginBottom: 4,
  },
  discount: {
    color: 'green',
  },
  buttonRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 8,
  },
  button: {
    marginRight: 6,
    marginBottom: 6,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 10,
  },
  error: {
    color: 'red',
    textAlign: 'center',
    marginBottom: 8,
  },
});

export default ProductList;
