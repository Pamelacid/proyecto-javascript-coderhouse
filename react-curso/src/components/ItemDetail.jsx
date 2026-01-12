import ItemCount from './ItemCount'

const ItemDetail = ({ name, description, price }) => {
  return (
    <div className='card'>
      <h2>{name}</h2>
      <p>{description}</p>
      <p>${price}</p>
      <ItemCount />
    </div>
  )
}

export default ItemDetail
