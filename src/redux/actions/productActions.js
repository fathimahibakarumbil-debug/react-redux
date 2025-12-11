export const fetchProducts = () => {
  return async (dispatch) => {
    dispatch({ type: "FETCH_PRODUCTS_REQUEST" });

    const res = await fetch('https://fakestoreapi.com/products');
    const data = await res.json();

    dispatch({
      type: "FETCH_PRODUCTS_SUCCESS",
      payload: data,
    });
  };
};

export const selectProduct = (product) => ({
  type: "SELECT_PRODUCT",
  payload: product,
});
