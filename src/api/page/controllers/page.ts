import {Context} from "koa";
import {getPage} from "./core/getPage";

export default {
  getPage: async (ctx: Context) => {
    try {
      const { id } = ctx.params;
      ctx.body = await getPage(id as string);
    } catch (error) {
      ctx.status = 400;
      ctx.body = error;
    }
  }
}