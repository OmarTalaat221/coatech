"use client";
import React, { useState, useEffect } from "react";
import PagesBanner from "@/components/PagesBanner/PagesBanner";
import Article from "./components/Article";
import { useDispatch, useSelector } from "react-redux";
import { handleFetchBlogs } from "@/features/blogsSlice";

const NewsLetterPage = () => {
  const dispatch = useDispatch();
  const { blogs, blogsLoading } = useSelector((state) => state.blogs);
  const newsletterBannerText = [
    {
      subtitle: "Stay Updated",
      title: "Newsletter",
      description:
        "Subscribe to our newsletter to receive the latest news and updates.",
    },
  ];

  // Breadcrumbs for the newsletter page
  const breadcrumbs = [{ label: "Newsletter", href: "" }];

  // Newsletter subscription form state
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    dispatch(handleFetchBlogs());
  }, [dispatch]);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Here you would handle the subscription logic (API call, etc.)
    setSubmitted(true);
  };

  return (
    <div>
      <PagesBanner
        textOptions={newsletterBannerText}
        showSideNav={false}
        showParticles={true}
        showButtons={false}
        breadcrumbs={breadcrumbs}
        rotateText={false}
        backgroundImage="/images/banner.jpg"
      />
      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Articles Section */}
        <h2 className="text-4xl font-bold mb-10 flex ">
          <span className="border-l-4 border-red-500 pl-2 text-center mx-auto text-co-dark-blue">
            Latest Articles
          </span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 mb-16">
          {blogsLoading ? (
            Array.from({ length: 6 }).map((_, index) => (
              <div
                key={index}
                className="bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-lg h-[450px] animate-pulse"
              >
                <div className="h-56 bg-gray-200"></div>
                <div className="p-6">
                  <div className="h-8 bg-gray-200 rounded mb-4"></div>
                  <div className="h-4 bg-gray-200 rounded mb-2"></div>
                  <div className="h-4 bg-gray-200 rounded mb-2"></div>
                  <div className="h-4 bg-gray-200 rounded w-2/3"></div>
                </div>
              </div>
            ))
          ) : (
            blogs?.message &&
            blogs.message.map((article, idx) => (
              <Article
                key={idx}
                image={article.image}
                title={article.title}
                excerpt={
                  article.content
                    ? article.content.substring(0, 150) + "..."
                    : ""
                }
                date={new Date(article.created_at).toLocaleDateString('en-US', { year: 'numeric', month: 'short' })}
                onReadMore={() => {}}
              />
            ))
          )}
        </div>
        {/* Subscription Form */}
        <div className="mt-16 max-w-xl mx-auto bg-gradient-to-br from-white via-yellow-50 to-red-50 p-1 rounded-2xl shadow-2xl border border-red-100">
          <div className="bg-white rounded-2xl p-8">
            <h3 className="text-3xl font-extrabold mb-6 text-center text-co-dark-blue tracking-tight drop-shadow-sm">
              Subscribe to our Newsletter
            </h3>
            <p className="text-center text-gray-500 mb-8 text-base">
              Get the latest articles, news, and updates delivered straight to
              your inbox.
            </p>
            {submitted ? (
              <div className="flex flex-col items-center justify-center py-8">
                <span className="text-green-600 text-xl font-semibold mb-2">
                  Thank you for subscribing!
                </span>
                <span className="text-gray-500">
                  You will receive our next update soon.
                </span>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="relative">
                  <input
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="w-full px-5 py-4 pl-12 border-2 border-gray-200 rounded-full focus:outline-none focus:ring-2 focus:ring-red-400 focus:border-transparent transition-all duration-200 text-lg shadow-sm bg-gray-50"
                  />
                  <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-red-400">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="w-6 h-6"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M16 12H8m8 0a4 4 0 11-8 0 4 4 0 018 0zm0 0v1a4 4 0 01-8 0v-1"
                      />
                    </svg>
                  </span>
                </div>
                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-red-500 to-red-500 hover:from-red-600 hover:to-red-600 text-white font-bold py-4 rounded-full shadow-lg transition-all duration-200 text-lg tracking-wide"
                >
                  Subscribe
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-5 h-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17 8l4 4m0 0l-4 4m4-4H3"
                    />
                  </svg>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewsLetterPage;
