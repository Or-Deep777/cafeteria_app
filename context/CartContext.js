import { createContext, useState } from 'react'

export const CartContext = createContext()

export function CartProvider({children}){
    const [carrinho, setCarrinho] = useState([])

    function adicionar(produto){
        setCarrinho([...carrinho,produto])
    }

    return(
        <CartContext.Provider value ={{carrinho, adicionar}}>
            {children}
        </CartContext.Provider>
    )
}