import {Context} from "koa";
import {getBooks} from "./core/getBooks";
import {IRequest} from "../../../../types/book/IRequest";
import {getBook} from "./core/getBook";

export default {
  getBook: async (ctx: Context) => {
    try {
      const { documentId } = ctx.request.query;
      ctx.body = await getBook(documentId as string);
    } catch (error) {
      ctx.status = 400;
      ctx.body = error;
    }
  },
  getBooks: async (ctx: Context) => {
    try {
      const query = ctx.request.query;
      ctx.body = await getBooks(query as unknown as IRequest);
    } catch (error) {
      ctx.status = 400;
      ctx.body = error;
    }
  },
};
