export interface IPost {
  link: string;
  title: string;
  pubDate: string;
  description: string;
  thumbnail: string;
}

export interface INews {
  success: boolean;
  message: string | null;
  data: {
    link: string;
    description: string;
    title: string;
    image: string;
    posts: IPost[] | null;
  };
}
