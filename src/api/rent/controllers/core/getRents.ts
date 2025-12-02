import {checkAdminRights} from "../../../../helper/checkAdminRights";

export async function getRents(token: string) {
  if (await checkAdminRights(token)) {
    return await strapi.documents('api::rent.rent').findMany({
      fields: ['mark', 'start', 'end'],
      populate: {
        client: {
          fields: ['phone_number', 'mail', 'username'],
        },
        books: {
          fields: ['name', 'author', 'ISBN'],
        },
      },
    });
  }
  return null;
}
