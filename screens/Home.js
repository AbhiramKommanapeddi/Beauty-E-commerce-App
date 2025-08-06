import React, { useEffect, useState } from 'react';
import { View, FlatList, Text, TextInput, Image, TouchableOpacity } from 'react-native';
import axios from 'axios';

export default function Home({ navigation }) {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios.get('https://dummyjson.com/products')
      .then(res => setProducts(res.data.products.filter(p => p.category === 'fragrances')))
      .catch(console.error);
  }, []);

  return (
    <View style={{ flex: 1, padding: 10 }}>
      <FlatList
        data={products}
        keyExtractor={item => item.id.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity onPress={() => navigation.navigate('ProductDetails', { product: item })}>
            <View style={{ flexDirection: 'row', marginBottom: 10 }}>
              <Image source={{ uri: item.thumbnail }} style={{ width: 60, height: 60 }} />
              <View style={{ marginLeft: 10 }}>
                <Text>{item.title}</Text>
                <Text>${item.price}</Text>
              </View>
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}
