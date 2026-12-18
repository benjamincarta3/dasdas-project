
import axios from "axios";

const API_URL =
  "https://techcrunch.com/wp-json/wp/v2/posts?per_page=10&_fields=id,date,link,title,excerpt,yoast_head_json.og_image,yoast_head_json.author,yoast_head_json.schema";

const RELATED_POSTS_URL =
  "https://techcrunch.com/wp-json/wp/v2/posts?per_page=4&_fields=id,date,link,title,excerpt,yoast_head_json.og_image,yoast_head_json.schema";

export const getPosts = () => {
  return axios.get(API_URL);
};

export const getRelatedPosts = (signal) => {
  return axios.get(RELATED_POSTS_URL, { signal });
};

export const getPostById = (id, signal) => {
  return axios.get(
    `https://techcrunch.com/wp-json/wp/v2/posts/${id}?_fields=id,date,link,title,content,yoast_head_json.og_image,yoast_head_json.author,yoast_head_json.schema`,
    { signal }
  );
};

export const getPostCategory = (post) =>
  post?.yoast_head_json?.schema?.["@graph"]?.find(
    (item) => item["@type"] === "NewsArticle"
  )?.articleSection?.[0] || "Technology";
