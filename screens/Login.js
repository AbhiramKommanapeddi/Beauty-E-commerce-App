import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity } from 'react-native';

export default function Login({ navigation }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  return (
    <View style={{ padding: 20 }}>
      <Text>Hello Again!</Text>
      <TextInput placeholder="Enter your email" value={email} onChangeText={setEmail} />
      <TextInput placeholder="Password" secureTextEntry value={password} onChangeText={setPassword} />
      <TouchableOpacity>
        <Text>Login</Text>
      </TouchableOpacity>
      <Text onPress={() => navigation.navigate('Register')}>Not a member? Register Now</Text>
    </View>
  );
}
