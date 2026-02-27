import { CartContext } from "@/context/CartContext";
import { useContext } from "react";
import { FlatList, Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { produtos } from "../../data/produtos";


export default function Bebidas(){

    const {adicionar} = useContext(CartContext)

    const bebidas = produtos.filter(
        item => item.categoria === "bebidas"
    );

    return(
        <View style={styles.container}>
            <Text style={styles.titulo}>☕ Nossas Bebidas</Text>

            <FlatList 
                data={bebidas}
                keyExtractor={(item)=>item.id.toString()}
                showsVerticalScrollIndicator={false}
                renderItem={({item})=>(
                    <View style={styles.card}>

                        <Image 
                            source={item.imagem}
                            style={styles.imagem}
                        />

                        <View style={styles.info}>
                            <Text style={styles.nome}>{item.nome}</Text>
                            <Text style={styles.descricao}>
                                {item.descricao}
                            </Text>

                            <View style={styles.footer}>
                                <Text style={styles.preco}>
                                    R$ {item.preco.toFixed(2)}
                                </Text>

                                <TouchableOpacity style={styles.botao} onPress={()=>adicionar()}>
                                    <Text style={styles.botaoTexto}>
                                        Adicionar
                                    </Text>
                                </TouchableOpacity>
                            </View>
                        </View>

                    </View>
                )}    
            />
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#f2f2f2",
        padding: 15,
    },

    titulo: {
        fontSize: 24,
        fontWeight: "bold",
        marginBottom: 15,
    },

    card: {
        backgroundColor: "#fff",
        borderRadius: 15,
        marginBottom: 20,
        overflow: "hidden",
        elevation: 4,
    },

    imagem: {
        width: "100%",
        height: 200,
    },

    info: {
        padding: 15,
    },

    nome: {
        fontSize: 18,
        fontWeight: "bold",
        marginBottom: 5,
    },

    descricao: {
        color: "#777",
        marginBottom: 10,
    },

    footer: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
    },

    preco: {
        fontSize: 18,
        fontWeight: "bold",
        color: "#e63946",
    },

    botao: {
        backgroundColor: "#8b4513",
        paddingVertical: 8,
        paddingHorizontal: 15,
        borderRadius: 20,
    },

    botaoTexto: {
        color: "#fff",
        fontWeight: "bold",
    }
});