import { commonState, IState } from "@lp-persada/type/global.type";
import { INews, IPost } from "@lp-persada/type/news/news.type";
import { ISchool } from "@lp-persada/type/school/school.type";
import { createReducer } from "@reduxjs/toolkit";
import { AxiosError } from "axios";
import { REQUEST_GET_DETAIL_BY_PATH, REQUEST_GET_NEWS } from "./actions";

export interface INewsState {
  newsData: IState<INews | null>;
  detailNews: IState<IPost[] | null>;
}

const initialState: INewsState = {
  newsData: { ...commonState, data: null },
  detailNews: { ...commonState, data: null },
};

export const NEWS_REDUCER = createReducer(initialState, (builder) => {
  builder

    // get news list
    .addCase(REQUEST_GET_NEWS.pending, (state) => {
      state.newsData.pending = true;
    })
    .addCase(REQUEST_GET_NEWS.fulfilled, (state, { payload }) => {
      state.newsData.pending = false;
      state.newsData.data = payload;
    })
    .addCase(REQUEST_GET_NEWS.rejected, (state, { payload }) => {
      state.newsData.error = payload as AxiosError;
    })

    // get news detail
    .addCase(REQUEST_GET_DETAIL_BY_PATH.pending, (state) => {
      state.detailNews.pending = true;
    })
    .addCase(REQUEST_GET_DETAIL_BY_PATH.fulfilled, (state, { payload }) => {
      state.detailNews.pending = false;
      state.detailNews.data = payload;
    })
    .addCase(REQUEST_GET_DETAIL_BY_PATH.rejected, (state, { payload }) => {
      state.detailNews.error = payload as AxiosError;
    });
});
