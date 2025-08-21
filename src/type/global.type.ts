import { AxiosError } from "axios";

export interface IState<T> {
  data?: T;
  pending: boolean;
  success: boolean;
  error: null | AxiosError;
  total?: number;
  isEmpty?: boolean;
}

export const commonState = {
  pending: false,
  success: false,
  error: null,
};
