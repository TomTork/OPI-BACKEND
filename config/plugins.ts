export default () => {
  return {
    'users-permissions': {
      config: {
        jwtManagement: 'legacy-support',
        jwt: {
          expiresIn: '2y',
        },
      },
    },
  };
};
