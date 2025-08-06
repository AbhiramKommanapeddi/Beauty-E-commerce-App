import React from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';

export default function Onboarding({ navigation }) {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Image source={require('../assets/onboarding.png')} style={{ width: 300, height: 300 }} />
      <Text>Your Beauty, Delivered</Text>
      <TouchableOpacity onPress={() => navigation.navigate('Login')}>
        <Text style={{ padding: 10, backgroundColor: '#D2979D', color: 'white', borderRadius: 10 }}>Get Started</Text>
      </TouchableOpacity>
    </View>
  );
}
