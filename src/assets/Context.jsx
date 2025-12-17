import { createContext, useContext, useState } from "react";


export const limelightContext = createContext();

export const Provider= ({children}) =>
{
    const [category, setCategory] = useState([])
    const [product, setProduct] = useState()
    const [selectedCategory, setSelectedCategory] = useState(null)
    const [selectedProduct, setSelectedProduct] = useState()
    const [addDel, setAddDel] = useState(1)
    


return (
    <limelightContext.Provider value={{
category,
setCategory,
product,
setProduct,
selectedCategory,
setSelectedCategory,
selectedProduct,
setSelectedProduct,
addDel,
setAddDel,



    }}>
    {children}
    </limelightContext.Provider>
)
}
