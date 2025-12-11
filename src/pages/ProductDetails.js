
import React, { useEffect } from "react";
import { useParams } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { addToCart } from "../redux/actions/cartActions";
import { selectProduct } from "../redux/actions/productActions";
import Styles from './ProductDetails.module.css';

function ProductDetails() {
  const { id } = useParams();
  const dispatch = useDispatch();

  const { list, selected } = useSelector((state) => state.products);

  useEffect(() => {
    if (!selected) {
      const found = list.find((item) => item.id === Number(id));
      if (found) dispatch(selectProduct(found));
    }
  }, [selected, list, id, dispatch]);

  if (!selected) return <h3>Loading product...</h3>;

  return (
    <div className={Styles.page}>
        <div className={Styles.box}>
      <img src={selected.image} width="150" alt="" />
      <h2>{selected.title}</h2>
      <p>{selected.description}</p>
      <h3>₹ {selected.price}</h3>

      <button className={Styles.btn} 
        onClick={() => dispatch(addToCart(selected))}
      >
        Add to Cart
      </button>
      </div>
    </div>
  );
}

export default ProductDetails;


