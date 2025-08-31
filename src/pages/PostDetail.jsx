import React from "react";
import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
const url = "https://jsonplaceholder.typicode.com/users";
function PostDetail() {
  const { id } = useParams(); //param object hai
  const [post, setPost] = useState(null);
  async function fetchPost() {
    const res = await fetch(`${url}/${id}`);
    const data = await res.json();
    setPost(data);
    return data;
  }
  useEffect(() => {
    fetchPost();
  }, []);
  return (
    <div>
      {post && (
        <>
          <h2>{post.username}</h2>
          <p>{post.name}</p>
        </>
      )}
    </div>
  );
}

export default PostDetail;
