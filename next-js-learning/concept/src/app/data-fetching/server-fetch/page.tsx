
interface Product {
    id : number ,
    title : string,
    price : number,
    category: string
}

interface ProductResponse {
    products : Product[];
    total : number
}

async function getProducts() : Promise <ProductResponse> {

    const response = await fetch('https://dummyjson.com/products', {
        // cache : 'no-store' // never cache ur response , always going t fetch fresh response 
        // cache : 'force-cache' // 
        cache : "reload"
    });
    
    if(!response.ok){
        throw new Error("failed to fetch products");
    }

    return response.json()
}

export default async function ServerSideFetchExample() {

    const products = await getProducts();
  return (
    <div>
        <h1>Server Side Data fetching </h1>
        <h3>{products.total} no. of products</h3>
        <div className="flex flex-col gap-4 ">
        {
            products.products.map((product) => (
                <div className="border-2 " key={product.id}>
                    <h3>{product.title}</h3>
                    <p>{product.price}</p>
                    <p>{product.category}</p>
                </div>
            ))
        }
        </div>
        
    </div>
  )
}
