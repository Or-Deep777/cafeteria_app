import { useRouter } from "expo-router";
import { View, Text,StyleSheet, Button, Image, TouchableOpacity} from "react-native";

export default function Home(){

    const router = useRouter();
    
    return(

        
        <View style={styles.container}>
            <Image source={require("../assets/cafe-logotipo.png")} style={{ width: 200, height: 200, marginBottom: 20 }} />  
            <Text style={styles.text}>Bem-vindo à Cafeteria!</Text>

            <TouchableOpacity onPress={() => router.push("/produtos")} style={{ backgroundColor: "#8b4513", padding: 10, borderRadius: 5 }}>
                <Text style={{ color: "#fff", fontSize: 16 }}>Ver Cardápio</Text>
            </TouchableOpacity> 
        
          


        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor:"#ebc17d"
    },
    text: {
        fontSize: 22,
        marginBottom:20,
        fontWeight: 'bold',
    }
});