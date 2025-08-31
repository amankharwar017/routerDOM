import React from "react";
import { useState, useEffect } from "react";
import { useLoaderData, useParams } from "react-router-dom";
//likin loader pahele data ko fetch krte h baad me component ko mount krte hai
export async function loader({ params }) {
  //loader me kuch data milega
  const url = "https://jsonplaceholder.typicode.com/users";
  const res = await fetch(`${url}/${params.id}`); // pahele id ke liye useparam kar rahe the  lekin ab id params me se milega
  if (!res.ok) {
    throw new Error("something went wrong");
  }
  const data = await res.json();

  return data;
}
function PostDetail() {
  const post = useLoaderData();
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
