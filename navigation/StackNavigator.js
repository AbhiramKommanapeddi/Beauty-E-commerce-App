import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { NavigationContainer } from '@react-navigation/native';

import Onboarding from '../screens/Onboarding';
import Login from '../screens/Login';
import Register from '../screens/Register';
import Home from '../screens/Home';
import ProductDetails from '../screens/ProductDetails';
import Profile from '../screens/Profile';
import RegisterScreen from '../screens/Register';


const Stack = createNativeStackNavigator();

const StackNavigator = () => (
  <NavigationContainer>
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Onboarding" component={Onboarding} />
      <Stack.Screen name="Login" component={Login} />
      <Stack.Screen name="Register" component={Register} />
      <Stack.Screen name="Home" component={Home} />
      <Stack.Screen name="ProductDetails" component={ProductDetails} />
      <Stack.Screen name="Profile" component={Profile} />
      <Stack.Screen name="Register" component={RegisterScreen} />

    </Stack.Navigator>
  </NavigationContainer>
);

export default StackNavigator;
