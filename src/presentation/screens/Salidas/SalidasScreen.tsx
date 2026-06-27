import React from 'react';
import { ScrollView, Text, View, StyleSheet, TouchableOpacity } from 'react-native';

export default function SalidasScreen() {

    const salidas = [
        {
            id: 1,
            producto: 'Producto A',
            cantidad: 10,
            destino: 'Destino A',
            fecha: '2024-06-01'
        },
        {
            id: 2,
            producto: 'Producto B',
            cantidad: 5,
            destino: 'Destino B',
            fecha: '2024-06-02'
        }
    ];

    return (
        <ScrollView style={styles.container}>

            <Text style={styles.title}>
                Salidas
            </Text>

            <TouchableOpacity style={styles.button}>
                <Text style={styles.buttonText}>
                    + Nueva Salida
                </Text>
            </TouchableOpacity>

            {salidas.map((salida) => (
                <View key={salida.id} style={styles.card}>

                    <Text>
                        Producto: {salida.producto}
                    </Text>

                    <Text>
                        Cantidad: {salida.cantidad}
                    </Text>

                    <Text>
                        destino: {salida.destino}  
                    </Text>

                    <Text>
                        Fecha: {salida.fecha}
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
        fontWeight: "bold",
        color: "#0F4C81",
        marginBottom: 20,
    },

    button: {
        backgroundColor: "#0F4C81",
        padding: 15,
        borderRadius: 10,
        marginBottom: 20,
    },

    buttonText: {
        color: "#FFFFFF",
        textAlign: "center",
        fontWeight: "bold",
     },

     card: {
        backgroundColor: "#FFFFFF",
        padding: 15,
        borderRadius: 10,
        marginBottom: 15,
        elevation: 3,
    },
});
