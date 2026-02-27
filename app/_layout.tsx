import { Ionicons } from "@expo/vector-icons";
import { Stack, useRouter } from "expo-router";
import { useContext } from "react";
import { Text, TouchableOpacity, View } from "react-native";
import { CartContext, CartProvider } from '../context/CartContext';

function HeaderRight(){
    const {carrinho} = useContext(CartContext)
    const router = useRouter()

    return(
        <TouchableOpacity onPress={()=>router.push("/carrinho")}>
            <View>
                <Ionicons name="cart" size={24} color="black"/>
                {carrinho.length > 0 } && (
                    <View style={{
                        position: "absolute",
                        right: -6,
                        top: -5,
                        backgroundColor: "red",
                        borderRadius: 10,
                        width: 18,
                        height: 18,
                        justifyContent: "center",
                        alignContent: "center",
                    }}>
                    <Text style={{color:"#ffffff", fontSize:12}}>
                        {carrinho.length}
                    </Text> 
                    </View>
                )
            </View>
        </TouchableOpacity>
    )
}

export default function Layout(){
    return (
        <CartProvider>
        <Stack
            screenOptions={{
            headerRight:()=><HeaderRight/>
        }}>
            <Stack.Screen name="index" options={{ title: "Cafeteria" }} />
            <Stack.Screen name="produtos/index" options={{ title: "Nosso Cardápio" }} />
        </Stack>
        </CartProvider>
    )
}