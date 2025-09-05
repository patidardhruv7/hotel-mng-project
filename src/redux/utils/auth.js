export const login = ({ username, password }) => {
  return fetch("http://localhost:5000/users")
    .then(res => res.json())
    .then(users => users.find(u => u.username === username && u.password === password));
};

export const isAuthenticated = () => !!localStorage.getItem("user");
