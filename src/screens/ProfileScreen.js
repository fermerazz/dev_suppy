import React from "react";
import { View, Text, Image, StyleSheet} from "react-native";

export default function ProfileScreen() {
    return (
    <View style={styles.container}>
        <Image source={require("../../assets/logo.png")} style={styles.image} />
        <Text style={styles.name}>Meraz Sida Fernando</Text>
        <Text style={styles.email}>fernando_3141240111@utd.edu.mx</Text>
    </View>
    );
}

const styles = StyleSheet.create({
    container:{
        flex: 1,
        backgroundColor: "#b6d2b9",
        justifyContent:"center",
        alignItems:"center",
        padding:20
    },
    image: {
        width: 120,
        height: 120,
        marginBottom: 20,
        borderRadius: 60,
    },
    name:{
        fontSize: 24,
        fontWeight:"700",
        color:"#111"
    },
    email:{
        fontSize: 16,
        color:"#666",
        marginTop:8
    }
});