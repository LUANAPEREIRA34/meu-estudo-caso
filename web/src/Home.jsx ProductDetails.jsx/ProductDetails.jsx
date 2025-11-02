import { useParams,Link}from 'react-router-dom';

const products = [
    {id:1,name:'Produto A',price:10.0,description:'Descrição detalhada do Produto A,'},
    {id:2,name:'Produto B',price:20.0,description:'Descrição detalhada do Produto B,'},
{id:3,name:'Produto C',price:30.0,description:'Descrição detalhada do Produto,'},
];

function ProductDetails(){
    const {id}= useParams();
    const product=products.find((p) => p.id===Number(id));

    if (!product) return <h2>Produto não encontrado</h2>;

    return(
        <div>
            <h1>{product.name}</h1>
        <p>Preço:R${product.price}</p>
        <p>{product.description}</p>
        <link to="/">Voltar para a lista</link>
        </div>
        );
}

export default ProductDetails;