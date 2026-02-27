import { CartContext } from "@/context/CartContext";
import { useContext } from "react";
import { FlatList, Text, View } from "react-native";

export default function Carrinho(){
    const {carrinho} = useContext(CartContext)

    const total = carrinho.reduce((soma:any,item:any)=>soma+item.preco,0)

    return(
        <View>
            <Text>Meu carrinho</Text>
            <FlatList
            data={carrinho}
            keyExtractor={(item,index)=>index.toString()}
            renderItem={({item})=>(
                <View>
                    <Text>{item.nome}</Text>
                    <Text>R$ {item.preco.toFixed(2)}</Text>
                </View>
            )}
            />

        <Text>
            Total: R$ {total.toFixed(2)}
        </Text>

        </View>
    )
}