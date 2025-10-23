// Maps over posts and renders <Article /> for each one.
// Tests typically expect a container (e.g., <main>) with multiple <article>s inside.
import React from "react";
import Article from "../components/Article";

export default function ArticleList({ posts = [] }) {
  return (
    <main>
      {posts.map((p) => (
        <Article
          key={p.id}
          title={p.title}
          date={p.date}
          preview={p.preview}
          minutes={p.minutes}
        />
      ))}
    </main>
  );
}
