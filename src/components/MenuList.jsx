import React, { useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { fetchMenu } from '../store/menuSlice';
import FoodCard from './FoodCard';

const MenuList = () => {
  const dispatch = useDispatch();
  const { items, status, filter } = useSelector((state) => state.menu);

  useEffect(() => {
    dispatch(fetchMenu())
  }, [dispatch])

  const filteredItems = filter === "All" ? items : items.filter((item) => item.category === filter)

  if (status === "loading") {
    return (
      <div className="d-flex flex-column align-items-center justify-content-center py-5">
        <div className="spinner-border text-primary mb-3" role="status"></div>
        <h4 className="text-muted">Curating your menu...</h4>
      </div>
    )
  }

  if (status === "failed") {
    return (
      <div className="text-center py-5">
        <h4 className="text-danger">Failed to load menu. Please try again.</h4>
      </div>
    )
  }

  return (
    <div className="row g-4">
      {filteredItems.map((item) => (
        <div className="col-12 col-md-6 col-lg-3" key={item.id}>
          <FoodCard item={item} />
        </div>
      ))}
    </div>
  )
}

export default MenuList;