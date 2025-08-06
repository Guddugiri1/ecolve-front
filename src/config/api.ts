const API = {
  auth: {
    login: 'login/checkLogin',
    signin: 'user/add'
  },
  product: {
    getAll: 'products',
    getById: 'products',
    search: 'products/search',
  },
  category: {
    getAll: 'category/getAll',
  },
  orders: {
    getAll: 'orders',
    getById: 'orders/user',
    add: 'orders',
    update: 'orders/update',
    delete: 'orders/delete'
  },
  contact:{
    add:'contact/add'
  }

};
Object.freeze(API);
export default API;