
import { useEffect, useState } from "react"


const useProducts = () => {
    const [products, setProducts] = useState([])
    useEffect(() => {
<<<<<<< HEAD
        fetch('https://daruserver.vercel.app/products')
=======
        fetch('https://dk-server.vercel.app/products')
>>>>>>> 91eb8e31a9b07cf29c645ae7689f2e234906e0fd
        .then(res => res.json())
        .then(data => {
            setProducts(data)
        })
    },[])
    return {products}
}

export default useProducts