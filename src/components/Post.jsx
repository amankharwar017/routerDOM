import React from "react";
import { Link } from "react-router-dom";

function Post({ id, username }) {
  return (
    <div
      style={{ padding: "1rem", margin: "1rem", border: "2px solid #232323" }}
    >
      <Link to={id.toString()}>
        <h2>{username}</h2>
      </Link>
      <p>{id}</p>
    </div>
  );
}

export default Post;
