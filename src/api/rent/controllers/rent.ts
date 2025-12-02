import {deleteRent} from "./core/deleteRent";
import {getRent} from "./core/getRent";
import {getRents} from "./core/getRents";
import {registerRent} from "./core/registerRent";
import {IRent} from "../../../../types/rent/IRent";

export default {
  deleteRent: async (ctx: any) => {
    try {
      const { documentId, token } = ctx.request.query;
      ctx.body = await deleteRent(documentId as string, token as string);
    } catch (error) {
      ctx.status = 400;
      ctx.body = error;
    }
  },
  getRent: async (ctx: any) => {
    try {
      const { documentId, token } = ctx.request.query;
      ctx.body = await getRent(documentId as string, token as string);
    } catch (error) {
      ctx.status = 400;
      ctx.body = error;
    }
  },
  getRents: async (ctx: any) => {
    try {
      const { token } = ctx.request.query;
      ctx.body = await getRents(token as string);
    } catch (error) {
      ctx.status = 400;
      ctx.body = error;
    }
  },
  registerRent: async (ctx: any) => {
    try {
      const { token } = ctx.request.query;
      ctx.body = await registerRent(ctx.request.body as IRent, token as string);
    } catch (error) {
      console.log(error);
      ctx.status = 400;
      ctx.body = error;
    }
  },
};
