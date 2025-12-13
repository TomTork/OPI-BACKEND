import {registerClient} from "./core/registerClient";
import {changePassword} from "./core/changePassword";
import {getToken} from "./core/getToken";
import type {IClient} from "../../../../types/client/IClient";
import {getHash} from "./core/getHash";
import {getInfo} from "./core/getInfo";

export default {
  registerClient: async (ctx: any) => {
    try {
      ctx.body = await registerClient(ctx.request.body as IClient);
    } catch (error) {
      console.error(error);
      ctx.status = 400;
      ctx.body = error;
    }
  },
  changePassword: async (ctx: any) => {
    try {
      const { password, token } = ctx.request.query;
      ctx.body = await changePassword(password as string, token as string);
    } catch (error) {
      ctx.status = 400;
      ctx.body = error;
    }
  },
  getToken: async (ctx: any) => {
    try {
      const { login, password } = ctx.request.query;
      ctx.body = await getToken(login as string, password as string);
    } catch (error) {
      ctx.status = 400;
      ctx.body = error;
    }
  },
  getHash: async (ctx: any) => {
    try {
      const { password } = ctx.request.query;
      ctx.body = await getHash(password as string);
    } catch (error) {
      ctx.status = 400;
      ctx.body = error;
    }
  },
  getInfo: async (ctx: any) => {
    try {
      const { token } = ctx.request.query;
      ctx.body = await getInfo(token);
    } catch (error) {
      ctx.status = 400;
      ctx.body = error;
    }
  }
};