import React from "react";
import { useEffect, useState } from "react";
import Post from "../components/Post";
import { useLoaderData } from "react-router-dom";

export async function loader() {
  const endpoint = "https://jsonplaceholder.typicode.com/users";
  const res = await fetch(endpoint);
  const data = await res.json();
  return data;
}
function Posts() {
  const posts = useLoaderData();

  return (
    <>
      {posts &&
        posts.map((post) => (
          <Post key={post.id} id={post.id} username={post.username} />
        ))}
    </>
  );
}

export default Posts;
