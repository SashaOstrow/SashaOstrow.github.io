export default function WorkCard({ project, large = false, onOpen, onView }) {
  return (
    <div className="h-full rounded-[20px] p-5 text-center shadow-[0_4px_8px_rgba(0,0,0,0.1)]">
      {project.image &&
        (large ? (
          <div
            className="aspect-[4/3] w-full cursor-zoom-in overflow-hidden rounded-[10px]"
            onClick={onOpen}
          >
            <img
              src={project.image}
              alt={project.title}
              className="h-full w-full object-cover"
            />
          </div>
        ) : (
          <img
            src={project.image}
            alt={project.title}
            onClick={onOpen}
            className={onOpen ? 'cursor-zoom-in' : undefined}
            style={{ width: '100%', height: 'auto', margin: 0, borderRadius: '10px' }}
          />
        ))}
      <div className="h2">{project.title}</div>
      {project.url ? (
        <a href={project.url} target="_blank" rel="noreferrer noopener">
          <button className="b1" type="button">
            Explore
          </button>
        </a>
      ) : (
        onView && (
          <button className="b1" type="button" onClick={onView}>
            Explore
          </button>
        )
      )}
    </div>
  );
}