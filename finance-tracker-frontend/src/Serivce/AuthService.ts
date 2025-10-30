import axios from "axios";
import type { RegisterDto } from "../Dto/RegisterDto";
import type { LoginDto } from "../Dto/LoginDto";

const AUTH_API = "http://localhost:8090/api/auth";

export const registerApiCall = (register : RegisterDto) =>{
    return axios.post(`${AUTH_API}/register`, register);
}

export const loginApiCall = (login : LoginDto) =>{
    return axios.post(`${AUTH_API}/login`, login);
}

export const setToken = (token : string) => localStorage.setItem("token", token);
export const getToken = () => localStorage.getItem("token");

export const getUser = (username:string) => axios.get(`${AUTH_API}/get-user/${username}`);

export const setUserId = (id : number) => localStorage.setItem("userId", id.toString());
export const getUserId = () => localStorage.getItem("userId");

export const setRegisterUserName = (username : string) =>{
    localStorage.setItem("registerUserName", username);
}
export const getRegisterUserName = () =>{
    return localStorage.getItem("registerUserName");
}

export const setLoginUserName = (username : string) =>{
    localStorage.setItem("loginUserName", username);
}
export const getLoginUserName = () =>{
    return localStorage.getItem("loginUserName");
}
export const isLoginIn = () => getLoginUserName() !== null;
export const isRegisterIn = () => getRegisterUserName() !== null;

export const logoutApiCall = () =>{
    localStorage.clear();
}

export const formatNumber = (num: number) => {
    return num.toLocaleString("en-US");
};

