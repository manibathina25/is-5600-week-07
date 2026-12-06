import React, { useState, useEffect } from 'react'
import Card from './Card'
import Button from './Button'
import Search from './Search'
import { BASE_URL } from '../config'

const CardList = () => {
  // number of products per page
  const limit = 10;

  const [offset, setOffset] = useState(0);
  const [products, setProducts] = useState([]);
  const [tag, setTag] = useState('');

  // Fetch a page of products from the API whenever offset or tag changes
  const fetchProducts = () => {
    const params = new URLSearchParams({ offset, limit });
    if (tag) params.append('tag', tag);

    fetch(`${BASE_URL}/products?${params.toString()}`)
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((error) => console.error('Error fetching products:', error));
  };

  useEffect(() => {
    fetchProducts();
  }, [offset, tag]);

  // Filter by tag on the server and go back to the first page
  const filterTags = (tagQuery) => {
    setOffset(0);
    setTag(tagQuery);
  };

  const handlePrevious = (e) => {
    e.preventDefault();
    setOffset(Math.max(0, offset - limit));
  };

  const handleNext = (e) => {
    e.preventDefault();
    // don't page past the end of the results
    if (products.length === limit) {
      setOffset(offset + limit);
    }
  };

  return (
    <div className="cf pa2">
      <Search filter={filterTags} />
      <div className="mt2 mb2">
        {products && products.map((product) => (
          <Card key={product._id} {...product} />
        ))}
      </div>

      <div className="flex items-center justify-center pa4">
        <Button text="Previous" handleClick={handlePrevious} />
        <Button text="Next" handleClick={handleNext} />
      </div>
    </div>
  )
}

export default CardList;