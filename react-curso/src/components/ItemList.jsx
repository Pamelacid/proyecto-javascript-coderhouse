import Item from './Item'

const ItemList = ({ items }) => {
  return (
    <div className='grid'>
      {items.map(item => (
        <Item key={item.id} {...item} />
      ))}
    </div>
  )
}

export default ItemList
