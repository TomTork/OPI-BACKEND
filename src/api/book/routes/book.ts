module.exports = {
  routes: [
    {
      method: 'GET',
      path: '/book',
      handler: 'book.getBook',
      config: {
        auth: false,
      },
    },
    {
      method: 'GET',
      path: '/books',
      handler: 'book.getBooks',
      config: {
        auth: false,
      },
    },
  ],
};
