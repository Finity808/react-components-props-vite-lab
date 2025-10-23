import Article from "./Article";

function ArticleList({ posts }) {
  return (
    <main className="article-list"> {/* ← use <main> not <section> */}
      {posts.map((post) => (
        <div key={post.id} className="panel bubble">
          <Article
            title={post.title}
            date={post.date}
            preview={post.preview}
            minutes={post.minutes}
          />
        </div>
      ))}
    </main>
  );
}

export default ArticleList;
