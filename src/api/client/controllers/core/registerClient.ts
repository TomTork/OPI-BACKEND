import type {IClient} from "../../../../../types/client/IClient";
import {generateHash} from "../../../../helper/generateHash";
import {generateToken} from "../../../../helper/generateToken";

export async function registerClient(client: IClient) {
  const token = generateToken();
  const data = await strapi.documents('api::client.client').create({
    data: {
      hash_password: generateHash(client.password),
      username: client.login,
      mail: client.mail,
      phone_number: client.phone_number,
      token,
      is_admin: false,
    },
    status: 'published',
  });
  if (data && data.id) {
    return token;
  }
  return null;
}