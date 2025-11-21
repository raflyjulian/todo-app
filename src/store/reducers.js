import { ADD_TODO, CHANGE_STATUS, DELETE_TODO, EDIT_TODO, FETCH_TIME_FAILURE, FETCH_TIME_REQUEST, FETCH_TIME_SUCCESS, REORDER_TODOS } from "./actions";

const initialState = {
  todos: [],
  time: null,
  loading: false,
  error: null,
};

const todoReducer = (state = initialState, action) => {
  switch (action.type) {
    case ADD_TODO:
      return { ...state, todos: [...state.todos, action.payload] };

    case DELETE_TODO:
      return {
        ...state,
        todos: state.todos.filter((todo) => todo.id !== action.payload),
      };

    case EDIT_TODO:
      return {
        ...state,
        todos: state.todos.map((todo) =>
          todo.id === action.payload.id
            ? {
                ...todo,
                title: action.payload.title,
                description: action.payload.description,
                category: action.payload.category,
              }
            : todo
        ),
      };
    case CHANGE_STATUS:
      return {
        ...state,
        todos: state.todos.map((todo) =>
          todo.id === action.payload.id
            ? { ...todo, status: action.payload.status }
            : todo
        ),
      };

    case REORDER_TODOS:
      return { ...state, todos: action.payload };
    case FETCH_TIME_REQUEST:
      return { ...state, loading: true, error: null };
    case FETCH_TIME_SUCCESS:
      return { ...state, loading: false, time: action.payload };
    case FETCH_TIME_FAILURE:
      return { ...state, loading: false, error: action.payload };
    default:
      return state;
  }
};

export default todoReducer;
