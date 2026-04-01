import {View, Text, Button, Image, ScrollView, TouchableOpacity, StyleSheet} from "react-native";
import ProductListScreen from "./ProductListScreen";
import { Pressable } from "react-native";

export default function HomeScreen({navigation}){
    return(
        <ScrollView style={styles.container}>
            <Image 
            source={require("../../assets/logo.png")}
            style={styles.logo}
            />
            <Text style={styles.sectionTitle2}>
                DevSupply
            </Text>
            <Image 
            source={require("../../assets/banner.jpg")}
            style={styles.banner}
            />
            <Text style={styles.sectionTitle}>
                Productos Destacados
            </Text>
            <View style={styles.productPreview}>
                <View style={styles.productCard}>
                    <TouchableOpacity style={styles.button2} onPress={()=>navigation.navigate('ProductDetail', {name:"Mouse Ergonomico Vertical Logitech", price:1900, image:require("../../assets/mouse.jpg"), description:"Un mouse ligero y ergonomico, ideal para las sesiones largas de trabajo en el escritorio."})}>
                        <Image 
                        source={require("../../assets/mouse.jpg")}
                        style={styles.banner2}
                        />
                    </TouchableOpacity>
                </View>

                <View style={styles.productCard}>
                    <TouchableOpacity style={styles.button2} onPress={()=>navigation.navigate('ProductDetail', {name:"USB C Hub UGREEN", price:440, image:require("../../assets/hub.jpg"), description:"Un HUB de entrada tipo C, el cual permite la coneccion de diferentes dispositivos a la computadora que se conecte, tambien cuenta con entrada hdmi."})}>
                        <Image 
                        source={require("../../assets/hub.jpg")}
                        style={styles.banner2}
                        />
                    </TouchableOpacity>
                </View>
            </View>
            <Image 
            source={require("../../assets/banner2.png")}
            style={styles.banner}
            />
            <TouchableOpacity style={styles.button} onPress={()=>navigation.navigate("ProductList")}>
                <Text style={styles.buttontxt}>Ver productos</Text>
            </TouchableOpacity>

        </ScrollView>
    ); 
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#b6d2b9",
    },
    logo: {
        width: 120,
        height: 120,
        alignSelf: "center",
        resizeMode: "contain",
    },
    banner: {
        width: "90%",
        height: 120,
        alignSelf: "center",
        marginTop: 20,
        borderRadius: 20,
    },
    sectionTitle: {
        fontSize: 22,
        fontWeight: "bold",
        marginTop: 30,
        textAlign: "center",
        color: "#000000",
        letterSpacing: 0.5,
    },
    sectionTitle2: {
        fontSize: 22,
        fontWeight: "bold",
        marginTop: 10,
        textAlign: "center",
        color: "#000000",
        letterSpacing: 1,
    },
    productPreview: {
        flexDirection: "row",
        justifyContent: "space-around",
        marginTop: 20,
        marginBottom: 26,
    },
    productCard: {
        width: 120,
        height: 120,
        backgroundColor: "#FFFFFF",
        borderRadius: 10,
        justifyContent: "center",
        alignItems: "center",
        elevation: 5,
        shadowColor: "#0F2A21",
        shadowOpacity: 0.15,
        shadowRadius: 6,
        shadowOffset: { width: 0, height: 3 },
    },
    button: {
        width: 150,
        paddingVertical: 14,
        alignSelf: "center",
        marginTop: 30,
        marginBottom: 20,
        backgroundColor: "#0F2A21",
        borderRadius: 6,
        justifyContent: "center",
        alignItems: "center",
        elevation: 3,
    },
    buttontxt: {
        color: "#FFFFFF",
        fontSize: 16,
        fontWeight: "bold",
        letterSpacing: 0.5,
    },
    banner2: {
        width: "99%",
        height: "99%",
        resizeMode: "contain",
        borderRadius: 8,
    },
    button2: {
        width: "100%",
        height: "100%",
        borderRadius: 5,
        borderColor:"#000000",
        borderWidth: 2,
    },
});