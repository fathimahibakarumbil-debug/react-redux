
import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { removeFromCart } from "../redux/actions/cartActions";
import Styles from './Cart.module.css';

function Cart() {
  const cart = useSelector((state) => state.cart);
  const dispatch = useDispatch();

  return (
    <div style={{ textAlign: "center", marginTop: "150px" }}>
      <h2>Your Cart</h2>

      {cart.length === 0 ? (
        <p>No items in cart</p>
      ) : (
        <div className={Styles.pge}>
          {cart.map((item, i) => (
            <div className={Styles.card}key={i} >
              <img src={item.image} width="80" alt="" />
              <h4>{item.title}</h4>
              <p>₹ {item.price}</p>

              <button className={Styles.button}
               
                onClick={() => dispatch(removeFromCart(item.id))}
              >
                Remove
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Cart;

