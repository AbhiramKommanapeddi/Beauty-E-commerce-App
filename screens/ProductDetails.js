import React from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';

export default function ProductDetails({ route }) {
  const { product } = route.params;

  return (
    <View style={{ padding: 20 }}>
      <Image source={{ uri: product.thumbnail }} style={{ width: '100%', height: 300 }} />
      <Text>{product.title}</Text>
      <Text>{product.description}</Text>
      <Text>${product.price}</Text>
      <TouchableOpacity>
        <Text style={{ backgroundColor: 'black', color: 'white', padding: 10 }}>Add to Bag</Text>
      </TouchableOpacity>
    </View>
  );
}
