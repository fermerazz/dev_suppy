import React from "react";
import { View, Text, StyleSheet, FlatList } from "react-native";
import ProductCard from "../components/ProductCard";

export default function OffersListScreen({navigation}) {
    const products = [
        {
            id: "1",
            name: "Auriculares Razer BlackShark V2 X",
            price: 700,
            image: require("../../assets/aud.jpg"),
            description: "Headset profesional con sonido envolvente, micrófono con cancelación de ruido y diseño ultra ligero para largas sesiones de juego."    
        },
        {
            id: "2",
            name: "Mouse Logitech G502 HERO",
            price: 800,
            image: require("../../assets/g502.jpg"),
            description: "Mouse de alta precisión con sensor de 25K, 11 botones programables y pesas ajustables para un control total."   
        },
        {
            id: "3",
            name: "Teclado EPOMAKER Aula WIN60 HE",
            price: 500,
            image: require("../../assets/epo.jpg"),
            description: "Diseño compacto y minimalista con retroiluminación RGB, ideal para maximizar el espacio en tu escritorio sin perder rendimiento."
        },
        {
            id: "4",
            name: "Soporte de monitor North Bayou ",
            price: 600,
            image: require("../../assets/sop.jpg"),
            description: "Brazo articulado con resorte a gas que permite ajustar la altura y el ángulo de tu monitor para una ergonomía perfecta."
        },
    ];
    
    return (
    <View style={styles.container}>
        <Text style={styles.title}>Ofertas</Text>
        <FlatList
            data={products}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (<ProductCard name={item.name} price={item.price} image={item.image} description={item.description} navigation={navigation} />)}
            contentContainerStyle={styles.listContainer}
            showsVerticalScrollIndicator={false}
            
        />
    </View>
    );
}


const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#b6d2b9",
        paddingHorizontal: 16,
        paddingTop: 20,
    },
    title: {
        fontSize: 26,
        textAlign: 'center',
        fontWeight: "700",
        color: "#000000",
        marginBottom: 20,
    },
    listContainer: {
        paddingBottom: 20,
    },
});