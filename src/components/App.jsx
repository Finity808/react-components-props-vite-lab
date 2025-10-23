import About from "./About";
import Header from "./Header";
import ArticleList from "./ArticleList";
import blogData from "../data/blog";

import React, { useMemo, useState } from "react";
import "./App.css";

export default function App() {
  const FEED_LIMIT = 3;

  const [name, setName] = useState("");
  const [avatarURL, setAvatarURL] = useState("");
  const [text, setText] = useState("");
  const [posts, setPosts] = useState([]);

  const initials = useMemo(() => {
    if (!name.trim()) return "";
    const parts = name.trim().split(/\s+/);
    const first = parts[0]?.[0] ?? "";
    const last = parts[1]?.[0] ?? "";
    return (first + last).toUpperCase();
  }, [name]);

  function onPickAvatar(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setAvatarURL(url);
  }

  function formatStamp(d) {
    return d.toLocaleString(undefined, {
      month: "short",
      day: "numeric",
      hour: "numeric",
      minute: "2-digit",
    });
  }

  function onSubmit(e) {
    e.preventDefault();
    if (!text.trim()) return;
    const newPost = {
      id: crypto.randomUUID?.() ?? String(Date.now()),
      name: name.trim() || "Anonymous",
      avatarURL,
      text: text.trim(),
      time: new Date(),
    };
    setPosts((prev) => [newPost, ...prev].slice(0, FEED_LIMIT));
    setText("");
  }

  const onDelete = (id) => setPosts((p) => p.filter((x) => x.id !== id));

  return (
    <div className="App page">
      <div className="area">

        {/* These render the child components the test expects */}
        <Header name={blogData.name} />
        <About image={blogData.image} about={blogData.about} />
        <ArticleList posts={blogData.posts} />

        {/* PROFILE PANEL */}
        <section className="panel profile">
          <form onSubmit={(e) => e.preventDefault()} className="profile-grid">
            <label htmlFor="avatar" className="avatar-frame">
              {avatarURL ? (
                <img src={avatarURL} alt="avatar" />
              ) : initials ? (
                <span className="avatar-initials">{initials}</span>
              ) : (
                <span className="avatar-emoji" aria-hidden>👤</span>
              )}
              <span className="edit-chip">Edit</span>
              <input
                id="avatar"
                type="file"
                accept="image/*"
                onChange={onPickAvatar}
                className="hidden-input"
              />
            </label>

            <div className="profile-fields">
              <label className="label">Display name</label>
              <input
                className="input"
                placeholder="e.g., Nova Coder"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
              <div className="hint">Your avatar + name appear on new posts.</div>
            </div>
          </form>
        </section>

        {/* COMPOSER PANEL */}
        <section className="panel composer">
          <form onSubmit={onSubmit} className="composer-form">
            <div className="row">
              <h2 className="title">New Post</h2>
              <div className="subtle">Auto timestamp on publish</div>
            </div>

            <div className="textarea-wrap">
              <textarea
                className="textarea"
                rows={5}
                placeholder="Write something insightful…"
                value={text}
                onChange={(e) => setText(e.target.value)}
              />
              <div className="textarea-status">
                {text.trim() ? "Ready to post…" : "Start typing…"}
              </div>
            </div>

            <div className="row">
              <label className="attach">
                <span className="icon" aria-hidden>🖼️</span>
                <input type="file" className="hidden-input" />
                <span>Attach image (optional)</span>
              </label>

              <button type="submit" className="btn-primary">
                <span className="icon" aria-hidden>📤</span>
                Post
              </button>
            </div>
          </form>

          {/* POST FEED */}
          <div className="feed">
            {posts.map((p) => (
              <article key={p.id} className="post">
                <div className="post-left">
                  <div className="post-avatar">
                    {p.avatarURL ? (
                      <img src={p.avatarURL} alt="" />
                    ) : (
                      <span className="avatar-emoji" aria-hidden>👤</span>
                    )}
                  </div>
                </div>

                <div className="post-body">
                  <div className="post-head">
                    <strong className="truncate">{p.name}</strong>
                    <time className="stamp">{formatStamp(p.time)}</time>
                  </div>
                  <p className="post-text">{p.text}</p>
                </div>

                <button
                  className="icon-btn"
                  aria-label="Delete post"
                  onClick={() => onDelete(p.id)}
                  title="Delete"
                >
                  🗑️
                </button>
              </article>
            ))}
          </div>
        </section>

        {/* Bottom Row for widgets */}
        <div className="bottom-row">
          {/* SLOT C / D */}
        </div>
      </div>
    </div>
  );
}
