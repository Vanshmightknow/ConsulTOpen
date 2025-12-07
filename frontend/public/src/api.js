import axios from 'axios';
const base = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';
const instance = axios.create({ baseURL: base });
export default instance;
