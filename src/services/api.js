
const API_BASE_URL = '/api'; 

const getToken = () => localStorage.getItem('token');

const handleResponse = async (response) => {
  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.error || 'Something went wrong');
  }
  return data;
};

export const authAPI = {
  login: async (username, password) => {

    const res = await fetch(`${API_BASE_URL}/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password })
    });
    return handleResponse(res);
  },

 register: async (formData) => {
  const res = await  fetch(`${API_BASE_URL}/signup`, {
    method: "POST",
    body: formData
  });

  return handleResponse(res);
},


  getMe: async () => {
    const response = await fetch(`${API_BASE_URL}/me`, {
      headers: { 'Authorization': `Bearer ${getToken()}` }
    });
    return handleResponse(response);
  }
};

export const postAPI = {
  getPosts: async (page = 1, limit = 20) => {
    const response = await fetch(
      `${API_BASE_URL}/posts?page=${page}&limit=${limit}`,
      { headers: { 'Authorization': `Bearer ${getToken()}` } }
    );
    return handleResponse(response);
  },

  getPostUser: async (id,page = 1, limit = 20) => {
    const response = await fetch(
      `${API_BASE_URL}/p/user/${id}?page=${page}&limit=${limit}`,
      { headers: { 'Authorization': `Bearer ${getToken()}` } }
    );
    return handleResponse(response);
  },


 createPost: async (formData) => {
  const response = await fetch(`${API_BASE_URL}/posts`, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${getToken()}` 
      // ❗ Don't manually set Content-Type for FormData!
    },
    body: formData // ✔ send the FormData directly
  });

  return handleResponse(response);
},


  likePost: async (id) => {
    const response = await fetch(`${API_BASE_URL}/posts/${id}/likes`, {
      method: 'POST',
      headers: { 'Authorization': `Bearer ${getToken()}` }
    });
    return handleResponse(response);
  }
};

export const profileAPI = {
  getMe: async () => {
    const response = await fetch(`${API_BASE_URL}/me`, {
      headers: { 'Authorization': `Bearer ${getToken()}` }
    });
    return handleResponse(response);
  },
  
  getProfile: async () => {
    const response = await fetch(`${API_BASE_URL}/profile`, {
      headers: { 'Authorization': `Bearer ${getToken()}` }
    });
    return handleResponse(response);
  },
  
  updateProfile: async (data) => {
    const response = await fetch(`${API_BASE_URL}/me`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${getToken()}`
      },
      body: JSON.stringify(data)
    });
    return handleResponse(response);
  },
  
  updateProfilePicture: async (file) => {
    const formData = new FormData();
    formData.append('profile_picture', file);
    
    const response = await fetch(`${API_BASE_URL}/profile/me/picture`, {
      method: 'PUT',
      headers: {
        'Authorization': `Bearer ${getToken()}`
      },
      body: formData
    });
    return handleResponse(response);
  }
};

export const commentAPI = {
  getComments: async (id) => {
    const response = await fetch(
      `${API_BASE_URL}/p/${id}/comments`,
      { headers: { 'Authorization': `Bearer ${getToken()}` } }
    );
    return handleResponse(response);
  },

  getCommentUser: async (id) => {
    const response = await fetch(
      `${API_BASE_URL}/comments/${id}/user`,
      { headers: { 'Authorization': `Bearer ${getToken()}` } }
    );
    return handleResponse(response);
  },

  addComment: async (id, content) => {
    const response = await fetch(
      `${API_BASE_URL}/p/${id}/comments`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${getToken()}`
        },
        body: JSON.stringify({ content })
      }
    );
    return handleResponse(response);
  }
};