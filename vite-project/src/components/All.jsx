import React from 'react';

const All = () => {
  return (
    <div className="portfolio">
      <style jsx>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        .portfolio {
          font-family: 'Arial', sans-serif;
          line-height: 1.6;
          color: #333;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          min-height: 100vh;
        }

        .hero {
          text-align: center;
          padding: 100px 20px;
          background: rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(10px);
          color: white;
          margin-bottom: 20px;
        }

        .hero h1 {
          font-size: 3.5rem;
          margin-bottom: 10px;
          font-weight: 700;
          text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3);
        }

        .hero h2 {
          font-size: 1.8rem;
          margin-bottom: 10px;
          font-weight: 300;
          opacity: 0.9;
        }

        .hero p {
          font-size: 1.2rem;
          opacity: 0.8;
        }

        .section {
          background: white;
          margin: 20px auto;
          padding: 40px;
          border-radius: 15px;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
          max-width: 1000px;
          transform: translateY(0);
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }

        .section:hover {
          transform: translateY(-5px);
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15);
        }

        .section h2 {
          color: #667eea;
          font-size: 2.2rem;
          margin-bottom: 20px;
          border-bottom: 3px solid #667eea;
          padding-bottom: 10px;
          display: inline-block;
        }

        .section p {
          font-size: 1.1rem;
          margin-bottom: 15px;
          line-height: 1.7;
          color: #555;
        }

        .skills-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 15px;
          margin-top: 20px;
        }

        .skill-item {
          background: linear-gradient(135deg, #667eea, #764ba2);
          color: white;
          padding: 15px 25px;
          border-radius: 25px;
          text-align: center;
          font-weight: 600;
          transform: scale(1);
          transition: transform 0.3s ease;
        }

        .skill-item:hover {
          transform: scale(1.05);
        }

        .exp-item {
          background: #f8f9ff;
          padding: 25px;
          border-radius: 10px;
          margin: 20px 0;
          border-left: 4px solid #667eea;
        }

        .exp-item h3 {
          color: #667eea;
          font-size: 1.4rem;
          margin-bottom: 10px;
        }

        .exp-item strong {
          color: #764ba2;
        }

        .hobbies-list {
          display: flex;
          gap: 20px;
          flex-wrap: wrap;
          margin-top: 15px;
        }

        .hobby-item {
          background: linear-gradient(135deg, #ffeaa7, #fab1a0);
          padding: 15px 25px;
          border-radius: 25px;
          font-size: 1.1rem;
          font-weight: 600;
          color: #2d3436;
        }

        .contact-info {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 20px;
          margin-top: 20px;
        }

        .contact-item {
          background: #f8f9ff;
          padding: 20px;
          border-radius: 10px;
          text-align: center;
        }

        .contact-item a {
          color: #667eea;
          text-decoration: none;
          font-weight: 600;
          transition: color 0.3s ease;
        }

        .contact-item a:hover {
          color: #764ba2;
        }

        .footer {
          text-align: center;
          padding: 40px 20px;
          color: white;
          font-size: 1.1rem;
          margin-top: 40px;
        }

        .placeholder-note {
          background: #fff3cd;
          color: #856404;
          padding: 15px;
          border-radius: 8px;
          margin: 15px 0;
          border: 1px solid #ffeaa7;
          font-style: italic;
        }

        @media (max-width: 1200px) {
          .section {
            max-width: 95%;
            margin: 15px auto;
          }
        }

        @media (max-width: 768px) {
          .hero {
            padding: 60px 15px;
          }
          
          .hero h1 {
            font-size: 2.5rem;
          }
          
          .hero h2 {
            font-size: 1.4rem;
          }
          
          .section {
            margin: 10px;
            padding: 25px 20px;
            border-radius: 10px;
          }
          
          .section h2 {
            font-size: 1.8rem;
            margin-bottom: 15px;
          }
          
          .section p {
            font-size: 1rem;
          }
          
          .skills-grid {
            grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
            gap: 12px;
          }
          
          .skill-item {
            padding: 12px 18px;
            font-size: 0.95rem;
          }
          
          .hobbies-list {
            justify-content: center;
            gap: 15px;
          }
          
          .hobby-item {
            padding: 12px 20px;
            font-size: 1rem;
          }
          
          .contact-info {
            grid-template-columns: 1fr;
            gap: 15px;
          }
          
          .contact-item {
            padding: 15px;
          }
        }

        @media (max-width: 480px) {
          .hero {
            padding: 40px 10px;
          }
          
          .hero h1 {
            font-size: 2rem;
          }
          
          .hero h2 {
            font-size: 1.2rem;
          }
          
          .hero p {
            font-size: 1rem;
          }
          
          .section {
            margin: 8px;
            padding: 20px 15px;
          }
          
          .section h2 {
            font-size: 1.6rem;
          }
          
          .skills-grid {
            grid-template-columns: 1fr 1fr;
            gap: 10px;
          }
          
          .skill-item {
            padding: 10px 15px;
            font-size: 0.9rem;
          }
          
          .exp-item {
            padding: 20px 15px;
          }
          
          .exp-item h3 {
            font-size: 1.2rem;
          }
          
          .hobbies-list {
            flex-direction: column;
            align-items: center;
            gap: 10px;
          }
          
          .hobby-item {
            padding: 10px 18px;
            font-size: 0.95rem;
          }
          
          .footer {
            padding: 30px 15px;
            font-size: 1rem;
          }
        }

        @media (max-width: 320px) {
          .hero h1 {
            font-size: 1.8rem;
          }
          
          .section {
            margin: 5px;
            padding: 15px 12px;
          }
          
          .skills-grid {
            grid-template-columns: 1fr;
          }
          
          .skill-item {
            padding: 12px;
            font-size: 0.85rem;
          }
        }
      `}</style>

      <header id="home">
        <div className="hero">
          <h1>Nitesh Yogi</h1>
          <h2>Web Developer</h2>
          <p>Kathmandu, Nepal</p>
        </div>
      </header>

      <section id="about" className="section">
        <h2>About Me</h2>
        <p>
          I am passionate about building modern, responsive websites and improving user experience. 
          With a strong foundation in web development technologies and a keen eye for design, I strive 
          to create digital experiences that are both functional and beautiful.
        </p>
        <div className="placeholder-note">
          💡 Placeholder: You can expand this section with more details about your background, 
          passion for technology, and what drives you as a developer.
        </div>
      </section>

      <section id="skills" className="section">
        <h2>Skills</h2>
        <div className="skills-grid">
          <div className="skill-item">HTML</div>
          <div className="skill-item">CSS</div>
          <div className="skill-item">JavaScript</div>
          <div className="skill-item">Design Tools</div>
        </div>
      </section>

      <section id="experience" className="section">
        <h2>Experience</h2>
        <div className="exp-item">
          <h3>Intern – Sunway College Kathmandu</h3>
          <p><strong>Duration:</strong> 1 year</p>
          <p>Worked on frontend development, student projects, and team collaborations. 
             Gained hands-on experience with modern web technologies and collaborative 
             development practices.</p>
        </div>
      </section>

      <section id="education" className="section">
        <h2>Education</h2>
        <div className="exp-item">
          <h3>BSc (Hons) with AI</h3>
          <p>Comprehensive study combining computer science fundamentals with cutting-edge 
             artificial intelligence concepts and applications.</p>
        </div>
      </section>

      <section id="projects" className="section">
        <h2>Projects</h2>
        <div className="placeholder-note">
          💡 Placeholder: Add your projects here with:
          <br />• Project name and description
          <br />• Technologies used
          <br />• GitHub links or live demos
          <br />• Screenshots or project highlights
        </div>
      </section>

      <section id="hobbies" className="section">
        <h2>Hobbies</h2>
        <div className="hobbies-list">
          <div className="hobby-item">⚽ Football</div>
          <div className="hobby-item">🎵 Music</div>
        </div>
      </section>

      <section id="contact" className="section">
        <h2>Contact</h2>
        <div className="contact-info">
          <div className="contact-item">
            <h3>Email</h3>
            <a href="mailto:yoginitesh144@gmail.com">yoginitesh144@gmail.com</a>
          </div>
          <div className="contact-item">
            <h3>Phone</h3>
            <p>9822861880</p>
          </div>
        </div>
        <div className="placeholder-note">
          💡 Placeholder: Add your LinkedIn profile and GitHub links here for professional networking.
        </div>
      </section>

      <footer className="footer">
        <p>© 2025 Nitesh Yogi | Made with ❤️</p>
      </footer>
    </div>
  );
};

export default All;