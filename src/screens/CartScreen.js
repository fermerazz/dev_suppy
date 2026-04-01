import React from "react";
import { View, Text, FlatList, StyleSheet, TouchableOpacity, Image} from "react-native";

export default function CartScreen({cart,setCart}) {
    const total = cart.reduce((sum,item)=>sum+item.price,0);
    return (
    <View style={styles.container}>
        <Text style={styles.title}>Mi carrito</Text>
        <FlatList
            data={cart}
            keyExtractor={(_, index)=>index.toString()}
            renderItem={({item,index})=>(
                <View style={styles.card}>  
                    <Image source={item.image} style={styles.image} />
                    <View style={styles.info}>  
                        <Text style={styles.name}>{item.name}</Text>
                        <Text style={styles.price}>${item.price.toFixed(2)}</Text>
                        <TouchableOpacity style={styles.button2} onPress={()=>{setCart(cart.filter((_, i) => i !== index))}}> 
                            <Text style={styles.buttonText2}>Eliminar</Text>
                        </TouchableOpacity>
                    </View>
                </View>

            )}
            ListEmptyComponent={
                <Text style={styles.emptyText}>Tu carrito está vacío</Text>
            }
            contentContainerStyle={styles.listContainer}
        />
        <Text style={styles.total}>Total: ${total}</Text>
        <TouchableOpacity style={styles.button} onPress={()=>setCart([])} > 
            <Text style={styles.buttonText}>Vaciar carrito</Text>
        </TouchableOpacity>

    </View>
    );
}

const styles = StyleSheet.create({
    container:{
        flex: 1,
        backgroundColor: "#b6d2b9",
        padding:16
    },
    title:{
        fontSize:26,
        fontWeight:"700",
        color:"#000000",
        marginBottom:18
    },

    card:{
        flexDirection:"row",
        backgroundColor:"#fff",
        borderRadius:14,
        marginBottom:14,
        overflow:"hidden"
    },

    image:{
        width:100,
        height:"100%",
        resizeMode: 'contain',

    },

    info:{
        flex:1,
        padding:12,
        justifyContent:"space-between"
    },

    name:{
        fontSize:16,
        fontWeight:"600",
        color:"#111"
    },

    price:{
        fontSize:15,
        color:"#2a94f1",
        marginTop:4,
        fontWeight:"700"
    },

    button2:{
        backgroundColor:"#000000",
        paddingVertical:6,
        paddingHorizontal:12,
        borderRadius:8,
        alignSelf:"flex-end",
        marginTop:6
    },

    buttonText2:{
        color:"#fff",   
        fontSize:13,
        fontWeight:"600"
    },

    emptyText:{
        fontSize:16,
        color:"#777",
        alignSelf:"center",
        marginTop:40,
    },

    listContainer:{
        paddingBottom:20
    },

    total:{
        fontSize:20,
        fontWeight:"700",
        color:"#111111"
    },

    button:{
        backgroundColor:"#000",
        padding:15,
        borderRadius:12,
        marginTop:20,
        alignItems:"center"
    },

    buttonText:{
        color:"#fff",   
        fontSize:16,
        fontWeight:"600"
    },
});