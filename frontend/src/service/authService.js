const API_URL = 'http://localhost:3000/auth';

export const registerUser = async (regData) =>{
    const response = await fetch(`${API_URL}/register`, {
        method : 'POST',
        headers :  {'Content-Type' : 'application/json'},
        body : JSON.stringify(regData),
      });
      return response;
};

export const loginUser = async (loginData) => {
    const response = await fetch(`${API_URL}/login`, {
        method : 'POST',
        headers : {'Content-Type' : 'application/json'},
        body : JSON.stringify(loginData),
    });
    return response;
};

export const checkNickname = async (nickname) => {
    const response =  await fetch(`${API_URL}/check-nickname?nickname=${nickname}`, {
        method : 'GET',
    });
    return response;
};


export const updateUserInfo = async (updateData) => {
    const response =  await fetch(`${API_URL}/update`, {
        method : 'POST',
        headers : {
            'Content-Type' : 'application/json',    
        }, 
        body : JSON.stringify(updateData),
    });
    return response;
};