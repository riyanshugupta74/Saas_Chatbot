import {
    isLoading,
    setUser,
    setToken,
    setError,
    logout
} from "../features/auth/authSlice"

import {
    registerUser,
    verifyEmail,
    loginUser,
    logoutUser,
    resetEmail,
    resetPassword
} from "../services/auth.api"

export const registerUser = (name, username, email, password) => async (dispatch)=>{
    try{

        dispatchEvent(isLoading());

        const response = await  registerUser(name, username, email, password);

        if (response.status === 201){
            dispatch(setUser(response.data.user));
            dispatch(isLoading());
        }
        else{
            dispatch(setError(response.data.message));
            dispatch(isLoading());
        }
    }catch(error){
        console.log(error);
        dispatch(setError(error));
    }
};

export const verifyEmail = (token) => async (dispatch) => {
    try{
        ispatch(isLoading());

        const response = await verifyEmail(token);

        if(response.status === 200){
            dispatch(setUser(response.data.token));
            dispatch(isLoading());
        }
        else{
            dispatch(setError(response.data.message));
            dispatch(isLoading());
        }
    }catch(error){
        console.log(error);
        dispatch(setError(error));
    }
}

    
export const loginUseer = (email,password) => async (dispatch)=>{
    try{
        dispatch(isLoading());

        const response = await loginUser(email,password);

        if(response.status === 200){
            dispatch(setToken(response.data.token));
            dispatch(isLoading());
        }
        else{
            dispatch(setError(response.data.message));
            dispatch(isLoading());
        }
    }catch(error){
        console.log(error);
        dispatch(setError(error));
    }
}

export const logoutUser = () => async (dispatch) =>{
    try{
        dispatch(isLoading());

        const response = await logoutUser();

        if(response.status === 200){
            dispatch(logout());
            dispatch(isLoading());
        }
        else{
            dispatch(setError(response.data.message));
            dispatch(isLoading());
        }
    }catch(error){
        console.log(error);
        dispatch(setError(error));
    }
}


export const forgotPassword = (email)=> async (dispatch)=>{
    try{
        dispatch(isLoading());

        const response = await resetEmail(email);

        if(response.status === 200){
            dispatch(setUser(response.data.token));
            dispatch(isLoading());
        }
        else{
            dispatch(setError(response.data.message));
            dispatch(isLoading());
        }
    }catch(error){
        console.log(error);
        dispatch(setError(error));
    }
}

export const resetPassword = (token,password, confirmPassword)=> async(dispatch) =>{
    try{
        dispatch(isLoading());

        const response = await resetPassword(token,password, confirmPassword);

        if(response.status === 200){
            dispatch(setUser(response.data.token));
            dispatch(isLoading());
        }
        else{
            dispatch(setError(response.data.message));
            dispatch(isLoading());
        }
    }catch(error){
        console.log(error);
        dispatch(setError(error));
    }
}

    