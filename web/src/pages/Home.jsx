import ProductCard from'../componets ProductCard';

const Products =[
    {id: 1,name:'Produto A',price:10.0},
{id:2,name:'Produto B',price:20.0},
{id:3,name:'Produto C',price:30.0},
];

function Home(){
    return (
        <div>
        <h1>Lista de Produtos</h1>
        {products.map((product)=> (
            <ProductCard key={product.id}product={product}/>
        ))}
        </div>

    );
}

export default Home;