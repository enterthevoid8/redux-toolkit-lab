import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import Section from '../../components/Section';
import { addToCart, optimisticAddToCart, rollbackOptimisticAdd } from '../cart/cartSlice';
import { useGetProductsQuery, useSearchProductsQuery } from './productsApi';

export default function ProductsDemo() {
  const dispatch = useDispatch();
  const [searchTerm, setSearchTerm] = useState('');
  const { data: products = [], isLoading, isError, refetch } = useGetProductsQuery();
  const { data: searchedProducts = [], isFetching } = useSearchProductsQuery(searchTerm, {
    skip: searchTerm.trim().length < 2,
  });

  const visibleProducts = searchTerm.trim().length >= 2 ? searchedProducts.slice(0, 8) : products;

  const handleOptimisticAdd = (product) => {
    dispatch(optimisticAddToCart(product));
    window.setTimeout(() => {
      if (product.title.toLowerCase().includes('iphone')) {
        dispatch(rollbackOptimisticAdd(product));
      }
    }, 700);
  };

  return (
    <Section
      title="4. RTK Query: products API"
      concept="createApi generates query hooks, loading states, cache, refetch, skip, and tag-based invalidation support."
    >
      <div className="row">
        <input value={searchTerm} onChange={(event) => setSearchTerm(event.target.value)} placeholder="Search products, e.g. phone" />
        <button className="secondary" onClick={refetch}>Refetch</button>
      </div>
      {isLoading || isFetching ? <p>Loading products...</p> : null}
      {isError ? <p className="error">Could not load products. Check your internet connection.</p> : null}
      <div className="product-grid">
        {visibleProducts.map((product) => (
          <article key={product.id} className="product-card">
            <img src={product.thumbnail} alt="" />
            <h3>{product.title}</h3>
            <p>${product.price}</p>
            <div className="row wrap">
              <button onClick={() => dispatch(addToCart(product))}>Add</button>
              <button className="secondary" onClick={() => handleOptimisticAdd(product)}>
                Optimistic add
              </button>
            </div>
          </article>
        ))}
      </div>
      <p className="hint">Optimistic rollback demo: click optimistic add on an iPhone product.</p>
    </Section>
  );
}
