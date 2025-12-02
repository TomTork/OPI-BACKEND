import {generateHash} from "../../../../helper/generateHash";

export async function getToken(login: string, password: string) {
  const hash = generateHash(password);
  const data = await strapi.documents('api::client.client').findFirst({
    filters: {
      $or: [
        {
          mail: {
            $eq: login,
          },
        },
        {
          username: {
            $eq: login,
          },
        },
      ],
    },
    fields: ['hash_password', 'token'],
  });
  if (data && data.id && data.hash_password === hash) {
    return data.token;
  }
  return null;
}
