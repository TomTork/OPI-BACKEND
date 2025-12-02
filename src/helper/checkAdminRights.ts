export async function checkAdminRights(token: string) {
  const currentUser = await strapi.documents('api::client.client').findFirst({
    filters: {
      token: {
        $eq: token,
      },
    },
    fields: ['is_admin'],
  });
  return !!(currentUser && currentUser.is_admin);

}