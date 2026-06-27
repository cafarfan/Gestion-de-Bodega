import React from 'react';
import { ScrollView, Text, View, StyleSheet } from 'react-native';

export default function InventarioScreen() {

    const inventario = [

        {
            id: 1,
            codigo: 'COD001',
            nombre: 'Nombre del Producto A',
            stock: 10,
            ubicacion: 'Ubicación A',
        },
        {
            id: 2,
            codigo: 'COD002',
            nombre: 'Nombre del Producto B',
            stock: 5,
            ubicacion: 'Ubicación B',
        },
    ];

    return (

        <ScrollView style={styles.container}>

            <Text style={styles.title}>
                Inventario
            </Text>

            {inventario.map((item) => (
                
            <View key={item.id} style={styles.card}>

                <Text style={styles.label}>
                    Código: {item.codigo}
                </Text>

                <Text>
                    Producto: {item.nombre}
                </Text>

                <Text>
                    Stock: {item.stock}
                </Text>

                <Text>
                    ubicación: {item.ubicacion}
                </Text>

        
             </View>

           ))}

            </ScrollView>
    );
}

const styles = StyleSheet.create({

    container: {
        flex: 1,
        backgroundColor: "#F4F6F8",
        padding: 20,
    },

    title: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#0F4C81',
        marginBottom: 20,
    },

    card: {
        backgroundColor: '#FFFFFF',
        padding: 15,
        borderRadius: 10,
        marginBottom: 15,
        elevation: 3,
    },

    label: {
        fontWeight: 'bold',
        marginBottom: 5,
    },
    
});