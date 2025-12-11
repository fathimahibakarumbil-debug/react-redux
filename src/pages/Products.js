
import React, { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { fetchProducts, selectProduct } from "../redux/actions/productActions";
import { NavLink } from "react-router-dom";
import Styles from './Products.module.css'

function Products() {
  const { list, loading } = useSelector((state) => state.products);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  if (loading) return <h3>Loading...</h3>;

  return (
    <div style={{ textAlign: "center", marginTop: "130px" }}>
      <h1 ><b>Our Products</b></h1>

      <div className={Styles.main}>
        {list.map((p) => (
          <div className={Styles.card} key={p.id}>
            <img src={p.image} alt={p.title} width="200" height="200" />

            <h4>{p.title.slice(0, 20)}...</h4>
            <p>₹ {p.price}</p>

        <NavLink to={`/ProductDetails/${p.id}`}>
               <button className={Styles.button}
                onClick={() => dispatch(selectProduct(p))}
              >
                Show More
              </button>
            </NavLink>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Products;

