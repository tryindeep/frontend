


async function getProducts(){
    // error
    // const shouldError = Math.random() > 0.5;
    const shouldError = true;
    if(shouldError){
        throw new Error('failed fetch products');
    }

    return [
        {
            id : 1, name : 'one'
        },
        {
            id : 2, name : 'Two'
        },
        {
            id :3 , name : 'Three'
        }
    
    ]
}

export default async function ErrorExample() {

    const products = await getProducts()
  return (
    <div className="p-4">
        <h1>Product List </h1>
        <div className="grid gap-4">
            {products.map((p) => (
                <div key={p.id}>
                    {p.name}
                </div>
            ))}
        </div>
    </div>
  )
}
