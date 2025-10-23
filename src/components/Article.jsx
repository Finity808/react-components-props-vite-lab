// Renders a single blog post in an <article> (tests expect <article>)
// Includes a default date if one isn’t provided.


export default function Article({ title, date = "January 1, 1970", preview, minutes }) {
  // Optional: “reading time” emojis (common in this lab’s tests)
  let readingTime = "";
  if (typeof minutes === "number") {
    if (minutes < 30) {
      const cups = Math.max(1, Math.ceil(minutes / 5));
      readingTime = "☕".repeat(cups) + ` ${minutes} min read`;
    } else {
      const bento = Math.max(1, Math.ceil(minutes / 10));
      readingTime = "🍱".repeat(bento) + ` ${minutes} min read`;
    }
  }

  return (
    
    <article>
      <h3>{title}</h3>
      <small>
        {date}
        {readingTime ? ` • ${readingTime}` : ""}
      </small>
      <p>{preview}</p>
    </article>
  );
}
