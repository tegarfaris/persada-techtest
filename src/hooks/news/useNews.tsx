import {
  NEWS_COLLECTION,
  REQUEST_GET_DETAIL_BY_PATH,
  REQUEST_GET_NEWS,
} from "@lp-persada/redux/news";
import { useAppDispatch, useAppSelector } from "@lp-persada/redux/useRedux";
import { useCallback } from "react";

const useNews = () => {
  const state = useAppSelector(NEWS_COLLECTION);
  const dispatch = useAppDispatch();

  const getNewsData = useCallback(() => {
    dispatch(REQUEST_GET_NEWS()).then((result) => {
      if (result.meta.requestStatus === "rejected") {
        console.log(result.payload.message);
      }
    });
  }, [dispatch]);

  const getDetailNews = useCallback(
    (path: string) => {
      dispatch(REQUEST_GET_DETAIL_BY_PATH(path)).then((result) => {
        if (result.meta.requestStatus === "rejected") {
          console.log(result.payload.message);
        }
      });
    },
    [dispatch]
  );

  return {
    ...state,
    getNewsData,
    getDetailNews,
  };
};

export default useNews;
