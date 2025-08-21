import { RootState } from "../store";
import { createSelector } from "@reduxjs/toolkit";

export const NEWS_SELECTORS = (state: RootState) => state.news;

export const NEWS_COLLECTION = createSelector(NEWS_SELECTORS, (state) => state);
