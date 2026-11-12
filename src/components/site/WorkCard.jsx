export default function WorkCard({ project }) {
  return (
    <div className="h-full rounded-[20px] p-5 text-center shadow-[0_4px_8px_rgba(0,0,0,0.1)]">
      {project.image && (
        <img
          src={project.image}
          alt={project.title}
          style={{ width: '100%', height: 'auto', margin: 0, borderRadius: '10px' }}
        />
      )}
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