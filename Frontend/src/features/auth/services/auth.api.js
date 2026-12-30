import axios from 'axios'


const api = axios.create({
    baseURL: import.meta.env.DEV
        ? "http://localhost:3000"
        : "https://my-backend-latest-2.onrender.com",
    withCredentials:true
})

// import api from "../api"; // Adjust path to your api file
// api.post("/api/interview/", formData);

export async function register({ username, email, password }) {

    try {
        const response = await api.post('/api/auth/register', {
            username, email, password
        })
        return response.data
    }
    catch (err) {
        console.log(err)
    }
}


export async function login({email, password}){
    
    try{
        const response = await api.post('/api/auth/login',{
            email, password
        })
        console.log("hello from the auth api")
        return response.data;

    }catch(err){
        console.log(err)
    }
}


export async function logout(){
    try{
        const response = await api.get('/api/auth/logout')

        return response.data;
    }catch(err){
        console.log(err)
    }
}


export async function getMe(){
    try{
        const response = await api.get('/api/auth/get-me')
        console.log(response,"this is the response")
        return response.data
    }catch(err){
        console.log("error from the getme")
        console.log(response,"this is the response")
    }
}

