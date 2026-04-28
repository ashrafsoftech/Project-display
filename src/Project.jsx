import { useFetchProject } from "./fetchProject";
const Project = () => {
  const { loading, project } = useFetchProject();
  console.log(loading, project);

  if (loading) {
    return (
      <section>
        <p>Loading...</p>
      </section>
    );
  }
  return (
    <section className="projects">
      <div className="title">
        <h2>Projects</h2>
        <div className="title-underline"></div>
      </div>
      <div className="projects-center">
        {project.map((item) => {
          const { id, title, url, image } = item;
          return (
            <a
              key={id}
              href={url}
              className="project"
              target="_blank"
              rel="noreferrer"
            >
              <img src={image} alt={title} className="img" />
              <h5>{title}</h5>
            </a>
          );
        })}
      </div>
    </section>
  );
};
export default Project;
