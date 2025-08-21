"use client";
import useNews from "@lp-persada/hooks/news/useNews";
import { IListPaths, INews, IPath } from "@lp-persada/type/news/news.type";
import React, { useEffect, useState } from "react";

const NewsMain: React.FC = () => {
  const { getNewsData, newsData, detailNews, getDetailNews } = useNews();
  const [categoryChoosed, setCategoryChoosed] = useState<IPath[]>();
  const [pathChoosed, setPathChoosed] = useState<string>();

  useEffect(() => {
    getNewsData();

    if (pathChoosed) {
      getDetailNews(pathChoosed);
    }
  }, [pathChoosed]);

  const category = newsData.data?.endpoints;

  return (
    <div className="p-5">
      List Berita
      <div className="flex flex-col w-full">
        <input type="text" placeholder="search.." />
        <div className="flex gap-2">
          Kategori:{" "}
          {category?.map((cat, idx) => {
            return (
              <div
                key={idx}
                className="rounded-[10px] border p-2 cursor-pointer"
                onClick={() => setCategoryChoosed(cat.paths)}
              >
                {cat.name}
              </div>
            );
          })}
        </div>

        <div>
          sub kategori:
          {categoryChoosed?.map((c, idx) => (
            <div
              key={idx}
              className="rounded-[10px] border p-2 cursor-pointer"
              onClick={() => setPathChoosed(c.path)}
            >
              {c.name}
            </div>
          ))}
        </div>

        {/* list news */}
      </div>
    </div>
  );
};

export default NewsMain;
