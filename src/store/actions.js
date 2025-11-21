export const ADD_TODO = 'ADD_TODO';
export const DELETE_TODO = 'DELETE_TODO';
export const EDIT_TODO = 'EDIT_TODO';
export const CHANGE_STATUS = 'CHANGE_STATUS';
export const REORDER_TODOS = 'REORDER_TODOS';


export const FETCH_TIME_REQUEST = 'FETCH_TIME_REQUEST';
export const FETCH_TIME_SUCCESS = 'FETCH_TIME_SUCCESS';
export const FETCH_TIME_FAILURE = 'FETCH_TIME_FAILURE';


export const addTodo = (todo) => ({type: ADD_TODO, payload: todo});
export const deleteTodo = (id) => ({type: DELETE_TODO, payload: id});
export const editTodo = (id, title, description, category) => ({type: EDIT_TODO, payload: {id, title, description, category}});
export const changeStatus = (id, status) => ({type: CHANGE_STATUS, payload: {id, status}});
export const reorderTodos = (todos) => ({type: REORDER_TODOS, payload: todos});

export const fetchTimeRequest = () => ({type: FETCH_TIME_REQUEST});
export const fetchTimeSuccess = (time) => ({type: FETCH_TIME_SUCCESS, payload: time});
export const fetchTimeFailure = (error) => ({type: FETCH_TIME_FAILURE, payload: error});