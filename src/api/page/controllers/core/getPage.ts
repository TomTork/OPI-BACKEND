export async function getPage(code: string) {
  return await strapi.documents('api::page.page').findFirst({
    filters: {
      code: {
        $eq: code,
      },
    },
    fields: ['description'],
  });
}