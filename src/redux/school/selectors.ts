import { RootState } from "../store";
import { createSelector } from "@reduxjs/toolkit";

export const SCHOOL_SELECTORS = (state: RootState) => state.school;

export const SCHOOL_COLLECTION = createSelector(
  SCHOOL_SELECTORS,
  (state) => state
);
