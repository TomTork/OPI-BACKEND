import {generateHash} from "../../../../helper/generateHash";
import {generateToken} from "../../../../helper/generateToken";

export async function changePassword(password: string, token: string) {
  const data = await strapi.documents('api::client.client').findFirst({
    filters: {
      token: {
        $eq: token
      },
    },
    fields: ['id'],
  });
  if (data && data.id) {
    const __token = generateToken();
    const __data = await strapi.documents('api::client.client').update({
      documentId: data.documentId,
      data: {
        hash_password: generateHash(password),
        token: __token,
      },
      status: 'published',
    });
    if (__data && __data.id) return __token;
    return null;
  }
  return null;
}