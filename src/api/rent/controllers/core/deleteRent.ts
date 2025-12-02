import {checkAdminRights} from "../../../../helper/checkAdminRights";

export async function deleteRent(documentId: string, token: string) {
  if (await checkAdminRights(token)) {
    return await strapi.documents('api::rent.rent').delete({
      documentId,
    });
  }
}
