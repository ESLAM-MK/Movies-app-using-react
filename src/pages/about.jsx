import React from 'react';

const About = () => {
    return (
        <>
        <div className="container my-5">
  <div className="text-center mb-5">
    <h1 className="fw-bold text-primary">About Me</h1>
  </div>
  <div className="row align-items-center">

    <div className="col-md-4 text-center mb-4 mb-md-0">
      <img src="images/mee.PNG" alt="Eslam Medhat" className="img-fluid rounded-circle shadow-sm" style={{maxWidth:"250px"}}></img>
    </div>
    <div className="col-md-8">
      <h2 className="fw-bold">Eslam Medhat</h2>
      <h5 className="text-primary mb-3">Full Stack Web Developer</h5>
      <p>
        Hello! I'm <strong>Eslam Medhat</strong>, a Full Stack Web Developer with expertise in building modern web applications using Angular, Node.js, and other cutting-edge technologies. I enjoy creating responsive, user-friendly, and performant web solutions that bring ideas to life.
      </p>
      <p>
        I have experience in developing dynamic front-end interfaces, designing efficient backend APIs, and integrating databases for seamless data management. My focus is on writing clean, maintainable code and delivering high-quality products that exceed client expectations.
      </p>
      <h5 className="mt-4 fw-bold">Skills:</h5>
      <div className="d-flex flex-wrap gap-2">
        <span className="badge bg-primary">Angular</span>
        <span className="badge bg-success">Node.js</span>
        <span className="badge bg-warning text-dark">HTML</span>
        <span className="badge bg-info text-dark">CSS</span>
        <span className="badge bg-secondary">JavaScript</span>
        <span className="badge bg-dark">TypeScript</span>
        <span className="badge bg-danger">MongoDB</span>
        <span className="badge bg-primary">REST API</span>
      </div>
    </div>
  </div>
</div>
        </>
    );
}

export default About;
