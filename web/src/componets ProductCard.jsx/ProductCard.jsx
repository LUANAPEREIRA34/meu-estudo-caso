import{Link} from 'react-router-dom';

function ProductCard({ product}){
    return (
        <div style={{border:'1px solid #ccc',padding:'10px',margin:'10px'}}>
<h3>{product.name}</h3>
<p>preço:R$ {product.price}</p>
<link to={`/product/${product.id}`} >ver detalhes</link>
</div>
  );
}