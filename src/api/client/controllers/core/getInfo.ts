export async function getInfo(token: string) {
  return await strapi.documents('api::client.client').findFirst({
    filters: {
      token: {
        $eq: token,
      },
    },
    fields: ['phone_number', 'mail', 'is_admin'],
  });
}