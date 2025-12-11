const initialState = {
  list: [],
  loading: false,
  selected: null,
};

export default function productReducer(state = initialState, action) {
  switch (action.type) {
    case "FETCH_PRODUCTS_REQUEST":
      return { ...state, loading: true };

    case "FETCH_PRODUCTS_SUCCESS":
      return { ...state, loading: false, list: action.payload };

    case "SELECT_PRODUCT":
      return { ...state, selected: action.payload };

    default:
      return state;
  }
}
