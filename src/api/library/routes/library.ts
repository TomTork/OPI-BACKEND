module.exports = {
  routes: [
    {
      method: 'GET',
      path: '/library',
      handler: 'library.getLibrary',
      config: {
        auth: false,
      },
    },
    {
      method: 'GET',
      path: '/libraries',
      handler: 'library.getLibraries',
      config: {
        auth: false,
      },
    },
  ],
};
