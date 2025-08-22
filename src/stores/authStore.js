import { create } from 'zustand';


export const useAuth = create((set, get) => ({
  user: JSON.parse(localStorage.getItem('user')) || null,
  token: localStorage.getItem('token') || null,
  isAuthed: () => Boolean(get().token),
 login: ({ user, token }) => {
 localStorage.setItem('user', JSON.stringify(user));
 localStorage.setItem('token', token);
 set({ user, token });
},
logout: () => {
 localStorage.removeItem('user');
  localStorage.removeItem('token');
 set({ user: null, token: null });
},
updateUser: (user) => {
  localStorage.setItem('user', JSON.stringify(user));
 set({ user });
}
}));