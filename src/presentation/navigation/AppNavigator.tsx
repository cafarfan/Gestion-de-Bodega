import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import LoginScreen from '../screens/Login/LoginScreen';
import DashboardScreen from '../screens/Dashboard/DashboardScreen';
import ProductosScreen from '../screens/Productos/ProductosScreen';
import EntradasScreen from '../screens/Entradas/EntradasScreen';
import SalidasScreen from '../screens/Salidas/SalidasScreen';
import InventarioScreen from '../screens/Inventario/InventarioScreen';
import AgregarProductoScreen from '../screens/AgregarProducto/AgregarProductoScreen';
import EditarProductoScreen from '../screens/EditarProducto/EditarProductoScreen';
import AgregarEntradaScreen from "../screens/AgregarEntrada/AgregarEntradaScreen";

export type RootStackParamList = {
  Login: undefined;
  Dashboard: undefined;
  Productos: undefined;
  Entradas: undefined;
  Salidas: undefined;
  Inventario: undefined;
  AgregarProducto: undefined;
  EditarProducto: {
    producto: any;
  AgregarEntrada: undefined;  
  };

};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Login"
        screenOptions={{
          headerShown: false,
        }}
      >
        <Stack.Screen name="Login" component={LoginScreen} />

        <Stack.Screen name="Dashboard" component={DashboardScreen} />

        <Stack.Screen name="Productos" component={ProductosScreen} />

        <Stack.Screen name="Entradas" component={EntradasScreen} />

        <Stack.Screen name="Salidas" component={SalidasScreen} />

        <Stack.Screen name="Inventario" component={InventarioScreen} />

        <Stack.Screen name="AgregarProducto" component={AgregarProductoScreen} />

        <Stack.Screen name="EditarProducto" component={EditarProductoScreen} />

        <Stack.Screen name="AgregarEntrada" component={AgregarEntradaScreen} />

      </Stack.Navigator>
    </NavigationContainer>
  );
}
