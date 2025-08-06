import React from 'react';
import { View, Text } from 'react-native';

export default function Profile() {
  return (
    <View style={{ padding: 20 }}>
      <Text>👤 Olivia</Text>
      <Text>olivia@example.com</Text>

      <Text>• Order History</Text>
      <Text>• Language</Text>
      <Text>• Notifications</Text>
      <Text>• Contact Us</Text>
      <Text>• Logout</Text>
    </View>
  );
}
