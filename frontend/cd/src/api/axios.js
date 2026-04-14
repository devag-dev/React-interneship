import axios  from 'axios';
 const instance =axios.create({
    baseURL:'http://localhost:5000',
    headers:{
        'Content-Type':"application/json",
        'Accept':'application'
    }
 });
 export default instance;