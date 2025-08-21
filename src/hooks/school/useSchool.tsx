import {
  REQUEST_GET_SCHOOL,
  SCHOOL_COLLECTION,
} from "@lp-persada/redux/school";
import { useAppDispatch, useAppSelector } from "@lp-persada/redux/useRedux";
import { useCallback } from "react";

const useSchool = () => {
  const state = useAppSelector(SCHOOL_COLLECTION);
  const dispatch = useAppDispatch();

  const getSchoolData = useCallback(() => {
    dispatch(REQUEST_GET_SCHOOL()).then((result) => {
      if (result.meta.requestStatus === "rejected") {
        console.log(result.payload.message);
      }
    });
  }, []);

  return {
    ...state,
    getSchoolData,
  };
};

export default useSchool;
