export interface IPost {
  link: string;
  title: string;
  pubDate: string;
  description: string;
  thumbnail: string;
}

export interface IPath {
  name: string;
  path: string;
}
export interface IListPaths {
  name: string;
  paths: IPath[];
}
export interface INews {
  endpoints: IListPaths[];
  success: boolean;
  message: string | null;
}

export interface IDetailNews {
  link: string;
  description: string;
  title: string;
  image: string;
  posts: IPost[] | null;
}
