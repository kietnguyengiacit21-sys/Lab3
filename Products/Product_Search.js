import React, {useState} from 'react';
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  View,
} from 'react-native';
import {Button, Card, Text, TextInput} from 'react-native-paper';

const SEARCH_URL = 'https://dummyjson.com/products/search?q=';

const ProductSearch = () => {
  const [data, setData] = useState([]);
  const [value, setValue] = useState('');
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const [error, setError] = useState('');

  const searchProduct = async () => {
    const keyword = value.trim();

    if (!keyword) {
      setData([]);
      setSearched(false);
      setError('Please enter a product name.');
      return;
    }

    try {
      setLoading(true);
      setError('');
      setSearched(true);

      const response = await fetch(
        SEARCH_URL + encodeURIComponent(keyword),
      );

      if (!response.ok) {
        throw new Error('Network response was not ok');
      }

      const result = await response.json();
      setData(result.products);
    } catch (err) {
      console.error('Error fetching data:', err);
      setError('Cannot search products. Please try again.');
      setData([]);
    } finally {
      setLoading(false);
    }
  };

  const renderProduct = ({item}) => (
    <Card style={styles.card}>
      <Card.Title title="Product Detail" />
      <Card.Cover source={{uri: item.thumbnail || item.images?.[0]}} />
      <Card.Content style={styles.cardContent}>
        <Text variant="headlineSmall">Title: {item.title}</Text>
        <Text>Description: {item.description}</Text>
        <Text>Price: ${item.price}</Text>
        <Text>Discount: {item.discountPercentage}%</Text>
        <Text>Rating: {item.rating} stars</Text>
        <Text>Stock: {item.stock} units</Text>
        <Text>Brand: {item.brand || 'N/A'}</Text>
        <Text>Category: {item.category}</Text>
      </Card.Content>
    </Card>
  );

  return (
    <View style={styles.container}>
      <Text variant="headlineSmall" style={styles.screenTitle}>
        Search Products
      </Text>

      <TextInput
        label="Product name"
        placeholder="Example: phone"
        value={value}
        onChangeText={setValue}
        onSubmitEditing={searchProduct}
        mode="outlined"
        returnKeyType="search"
        style={styles.searchInput}
      />

      <Button mode="contained" onPress={searchProduct}>
        Search
      </Button>

      {error ? <Text style={styles.error}>{error}</Text> : null}

      {loading ? (
        <View style={styles.loadingBox}>
          <ActivityIndicator size="large" />
          <Text>Searching...</Text>
        </View>
      ) : (
        <FlatList
          data={data}
          renderItem={renderProduct}
          keyExtractor={item => item.id.toString()}
          contentContainerStyle={styles.listContent}
          ListEmptyComponent={
            searched && !error ? (
              <Text style={styles.emptyText}>No products found.</Text>
            ) : null
          }
        />
      )}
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
    marginBottom: 8,
    fontWeight: 'bold',
  },
  searchInput: {
    marginBottom: 8,
    backgroundColor: '#ffffff',
  },
  error: {
    color: 'red',
    marginTop: 8,
    textAlign: 'center',
  },
  loadingBox: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
  listContent: {
    paddingTop: 12,
    paddingBottom: 18,
  },
  card: {
    marginBottom: 14,
  },
  cardContent: {
    paddingTop: 12,
    paddingBottom: 12,
  },
  emptyText: {
    textAlign: 'center',
    marginTop: 30,
  },
});

export default ProductSearch;
