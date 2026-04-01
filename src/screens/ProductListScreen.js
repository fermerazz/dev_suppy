import React from "react";
import { View, Text, StyleSheet, FlatList } from "react-native";
import ProductCard from "../components/ProductCard";

export default function ProductListScreen({navigation}) {
    const products = [
        {
            id: "1",
            name: "Mouse Ergonomico Vertical Logitech",
            price: 1900,
            image: require("../../assets/mouse.jpg"),
            description: "Un mouse ligero y ergonomico, ideal para las sesiones largas de trabajo en el escritorio."    
        },
        {
            id: "2",
            name: "Teclado Mecanico Aula F75 x EPOMAKER",
            description: "Teclado mecanico con layout 75% gasket mount. Perfecto para quienes buscan ahorrar espacio en su area de trabajo sin sacrificar calidad.",
            price: 1750,
            image: require("../../assets/teclado.jpg"),
        },
        {
            id: "3",
            name: "USB C Hub UGREEN",
            description: "Un HUB de entrada tipo C, el cual permite la coneccion de diferentes dispositivos a la computadora que se conecte, tambien cuenta con entrada hdmi.",
            price: 440,
            image: require("../../assets/hub.jpg"),
        },
        {
            id: "4",
            name: "Router Asus WiFi 6",
            description: "Un router ideal para oficinas o escuelas, cuenta con la tecnologia WiFi 6. Permite la coneccion simultanea de muchos dispositivos a la red.",
            price: 1250,
            image: require("../../assets/router.jpg"),
        },
        
    ];
    
    return (
    <View style={styles.container}>
        <Text style={styles.title}>Catálogo de productos</Text>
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