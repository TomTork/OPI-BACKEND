module.exports = {
  routes: [
    {
      method: 'GET',
      path: '/rent',
      handler: 'rent.getRent',
      config: {
        auth: false,
      },
    },
    {
      method: 'GET',
      path: '/rents',
      handler: 'rent.getRents',
      config: {
        auth: false,
      },
    },
    {
      method: 'POST',
      path: '/rent',
      handler: 'rent.registerRent',
      config: {
        auth: false,
      },
    },
    {
      method: 'DELETE',
      path: '/rent',
      handler: 'rent.deleteRent',
      config: {
        auth: false,
      },
    },
  ],
};
