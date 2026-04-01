import {View, Text, Image, StyleSheet, TouchableOpacity} from 'react-native';

export default function ProductCard({name, price, image, description, navigation}) {
    return (
        <TouchableOpacity style={styles.card} onPress={() => navigation.navigate('ProductDetail', {name:name, price:price, image:image, description:description})}>
                <Image source={image} style={styles.image} />
                <View style={styles.infoContainer}>
                    <Text style={styles.productName}>{name}</Text>
                    <Text style={styles.productPrice}>${price}</Text> 
                </View>
        </TouchableOpacity>
    )
}

const styles = StyleSheet.create({
    card: {
        backgroundColor: '#fff',
        borderRadius: 16,
        overflow: 'hidden', 
        marginBottom: 16,
        elevation: 4,
        shadowcolor: '#000',
        shadowopacity: 0.008,
        shadowradius: 8,
        shadowoffset: { width: 0, height: 3 }
    },
    image: {
        width: '100%',
        height: 250,
        resizeMode: 'contain',
    },
    
    infoContainer: {
        padding: 12,
    },

    productName: {
        fontSize: 16,
        fontWeight: '700',
        color: '#111',
    },

    productPrice: {
        fontSize: 14,
        margintop: 4,
        color: '#666',
    }

});
    