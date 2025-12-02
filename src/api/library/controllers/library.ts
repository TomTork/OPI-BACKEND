import {Context} from "koa";
import {getLibrary} from "./core/getLibrary";
import {getLibraries} from "./core/getLibraries";

export default {
  getLibrary: async (ctx: Context) => {
    try {
      const { documentId } = ctx.request.query;
      ctx.body = await getLibrary(documentId as string);
    } catch (error) {
      ctx.status = 400;
      ctx.body = error;
    }
  },
  getLibraries: async (ctx: Context) => {
    try {
      ctx.body = await getLibraries();
    } catch (error) {
      ctx.status = 400;
      ctx.body = error;
    }
  },
}