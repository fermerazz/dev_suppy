import React from "react";
import { View, Text, Image, StyleSheet, ScrollView, TouchableOpacity } from "react-native";


export default function ProductDetailScreen({route,navigation,cart,setCart}) {
    const {name,price,image,description}=route.params;
    
    return (
        <ScrollView style={styles.container}>
            <Image source={image} style={styles.image} />
            <View style={styles.infocontainer}>
                <Text style={styles.name}>{name}</Text>
                <Text style={styles.price}>${price.toFixed(2)}</Text>
                <Text style={styles.descripcion}>{description}</Text>

                <TouchableOpacity style={styles.button} onPress={()=>{
                    const newProduct = {name,price,image};
                    setCart([...cart,newProduct]);
                    alert("Producto agregado al carrito")
                }}>
                    <Text style={styles.buttonText}>Agregar al Carrito</Text>
                </TouchableOpacity>

            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container:{
        flex: 1,
        backgroundColor: "#b6d2b9",
    },

    image:{
        marginTop:20,
        borderRadius:20,
        alignSelf:"center",
        width:"93%",
        height:300,
        resizeMode: 'stretch',
    },

    infocontainer:{
        width:"95%",
        alignSelf:"center",
        padding:20,
        marginTop:10,
        borderRadius:20,
        backgroundColor:"#ffffff"
    },

    name:{
        fontSize:26,
        fontWeight:"bold",
        color:"#030303"
    },

    price:{
        fontSize:22,
        color:"#5b99d0",
        marginTop:10,
        fontWeight:"600"
    },

    descripcion:{
        marginTop:20,
        fontSize:16,
        color:"#555",
        lineHeight:24
    },

    button:{
        backgroundColor:"#22433a",
        padding:15,
        borderRadius:10,
        marginTop:30,
        alignItems:"center"
    },
    buttonText:{
        color:"#fff",   
        fontSize:16,
        fontWeight:"600"
    }


});