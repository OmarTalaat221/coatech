"use client";
import React, { useEffect } from "react";
import NewsLetterCard from "./../Cards/NewsLetter";
import { useDispatch, useSelector } from "react-redux";
import { handleFetchBlogs } from "@/features/blogsSlice";

const NewsLetter = () => {
  const dispatch = useDispatch();
  const { blogs, blogsLoading } = useSelector((state) => state.blogs);

  useEffect(() => {
    dispatch(handleFetchBlogs());
  }, [dispatch]);
  console.log(blogs);

  return (
    <section className="container mx-auto">
      <h2 className="text-4xl font-bold mb-10 flex ">
        <span className="border-l-4 border-red-500 pl-2 text-center mx-auto text-co-dark-blue">
          Newsletter
        </span>
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 my-10 container mx-auto gap-10  ">
        {blogsLoading
          ? Array.from({ length: 4 }).map((_, index) => {
              return (
                <div
                  key={index}
                  className="h-64 bg-gray-200 animate-pulse rounded-lg"
                ></div>
              );
            })
          : blogs?.message?.slice(0, 4).map((blog, index) => {
              return (
                <NewsLetterCard
                  key={index}
                  image={blog?.image}
                  title={blog?.title}
                />
              );
            })}
      </div>
    </section>
  );
};

export default NewsLetter;
