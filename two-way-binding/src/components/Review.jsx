export default function Review({ interests, student }) {
  return (
    <figure>
      <blockquote>
        <p>{interests}</p>
      </blockquote>
      <figcaption>{student}</figcaption>
    </figure>
  );
}
