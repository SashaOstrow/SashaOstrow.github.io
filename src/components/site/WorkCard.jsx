export default function WorkCard({ project }) {
  return (
    <div className="card">
      {project.image && <img src={project.image} alt={project.title} />}
      <div className="h2">{project.title}</div>
      {project.url && (
        <a href={project.url} target="_blank" rel="noreferrer noopener">
          <button className="b1" type="button">
            Explore
          </button>
        </a>
      )}
    </div>
  );
}