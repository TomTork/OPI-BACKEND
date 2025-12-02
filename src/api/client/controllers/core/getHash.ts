import {generateHash} from "../../../../helper/generateHash";

export async function getHash(password: string) {
  return { password, hash: generateHash(password) };
}