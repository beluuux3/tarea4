import { useReducer, useEffect } from "react";

const initialState = {
  data: [],
  loading: true,
  error: null,
};

const dataReducer = (state, action) => {
  switch (action.type) {
    case "FETCH_INIT":
      return { ...state, loading: true, error: null };
    case "FETCH_SUCCESS":
      return { ...state, loading: false, data: action.payload, error: null };
    case "FETCH_FAILURE":
      return { ...state, loading: false, error: action.payload };
    default:
      return state;
  }
};

export const useFetchData = () => {
  const [state, dispatch] = useReducer(dataReducer, initialState);

  useEffect(() => {
    const fetchData = async () => {
      dispatch({ type: "FETCH_INIT" });
      try {
        const response = await fetch("/src/data/sample.json");
        if (!response.ok) {
          throw new Error("No se pudo cargar los datos");
        }
        const result = await response.json();
        dispatch({ type: "FETCH_SUCCESS", payload: result.entries || [] });
      } catch (error) {
        dispatch({ type: "FETCH_FAILURE", payload: error.message });
      }
    };

    fetchData();
  }, []);

  return state;
};
