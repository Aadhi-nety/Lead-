import axios from 'axios';

export default axios.create({
  baseURL: 'http://localhost:5000', // no /api
  withCredentials: true,            // needed for cookies
  headers: {
    'Content-Type': 'application/json'
  }
});
