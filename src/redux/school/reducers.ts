import { commonState, IState } from "@lp-persada/type/global.type";
import { ISchool } from "@lp-persada/type/school/school.type";
import { createReducer } from "@reduxjs/toolkit";
import { REQUEST_GET_SCHOOL } from "./actions";
import { AxiosError } from "axios";

export interface ISchoolState {
  schoolData: IState<ISchool[] | null>;
}

const initialState: ISchoolState = {
  schoolData: { ...commonState, data: null },
};

export const SCHOOL_REDUCER = createReducer(initialState, (builder) => {
  builder

    // get school list
    .addCase(REQUEST_GET_SCHOOL.pending, (state) => {
      state.schoolData.pending = true;
    })
    .addCase(REQUEST_GET_SCHOOL.fulfilled, (state, { payload }) => {
      state.schoolData.pending = false;
      state.schoolData.data = payload.dataSekolah;
    })
    .addCase(REQUEST_GET_SCHOOL.rejected, (state, { payload }) => {
      state.schoolData.error = payload as AxiosError;
    });
});
