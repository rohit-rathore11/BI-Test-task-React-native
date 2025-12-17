import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { Provider } from 'react-redux';
import { store } from './src/redux/store';

import Login from './src/screens/Login';

import ProductList from './src/screens/ProductList';
const Stack = createStackNavigator();

export default function App() {
  return (
    <Provider store={store}>
      <NavigationContainer>
        <Stack.Navigator initialRouteName="Login">
          <Stack.Screen name="Login" component={Login} />
          <Stack.Screen name="Products" component={ProductList} options={{ title: 'E-Shop' }} />
        </Stack.Navigator>
      </NavigationContainer>
    </Provider>
  );
}