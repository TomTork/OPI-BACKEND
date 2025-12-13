module.exports = {
  routes: [
    {
      method: 'GET',
      path: '/client/token',
      handler: 'client.getToken',
      config: {
        auth: false,
      },
    },
    {
      method: 'POST',
      path: '/client/password',
      handler: 'client.changePassword',
      config: {
        auth: false,
      }
    },
    {
      method: 'POST',
      path: '/client/register',
      handler: 'client.registerClient',
      config: {
        auth: false,
      },
    },
    {
      method: 'GET',
      path: '/client/hash',
      handler: 'client.getHash',
      config: {
        auth: false,
      },
    },
    {
      method: 'GET',
      path: '/client/hash',
      handler: 'client.getHash',
      config: {
        auth: false,
      },
    },
    {
      method: 'GET',
      path: '/client/info',
      handler: 'client.getInfo',
      config: {
        auth: false,
      }
    }
  ],
};
