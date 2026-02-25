import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { setFilter } from '../store/menuSlice'

const Filter = () => {
  const dispatch = useDispatch();
  const { categories, filter } = useSelector(state => state.menu);

  return (
    <div className="d-flex flex-wrap gap-2 mb-5 justify-content-center">
      {categories.map((cat) => (
        <button
          key={cat}
          className={`btn rounded-pill px-4 py-2 border-0 transition-all ${filter === cat
              ? "btn-primary shadow-lg"
              : "glass text-muted"
            }`}
          onClick={() => dispatch(setFilter(cat))}
          style={{ transition: 'all 0.3s ease' }}
        >
          {cat}
        </button>
      ))}
    </div>
  )
}

export default Filter;