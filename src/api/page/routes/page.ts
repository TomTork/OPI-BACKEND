module.exports = {
  routes: [
    {
      method: 'GET',
      path: '/page/:id',
      handler: 'page.getPage',
      config: {
        auth: false,
      },
    },
  ],
};
