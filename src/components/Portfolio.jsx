import React from 'react';
import './Profile.css'; 

const Portfolio = () => {
  return (
    <div className="portfolio-container">
      <header>
        <div className="logo">Student Web Portfolio</div>
        <nav>
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#project">Project</a>
          <a href="#reflection">Reflection</a>
        </nav>
      </header>

      <section className="hero" id="home">
        <div className="image-container">
          {/* Ensure unnamed.png is in your public folder or imported */}
          <img src="unnamed.png" alt="Shanne" className="profile-image" />
        </div>
        <div className="content">
          <h1>Hello I'm Shanne Cleamer Dimapiles</h1>
          <div className="typewriter">
            I'm a future <span>Designer</span>
          </div>
          <p>I'm passionate about drawing and painting also programming maybe.</p>
        </div>
      </section>

      <section id="about">
        <h2>About Me</h2>
        <p>
          I’m excited to share a little bit about myself. Even though I’m still getting to know myself better, I’m interested in drawing and painting, and I also love creating short stories that I enjoy reading on my own. I’m a huge fan of K-dramas, C-dramas, and Thai dramas, and of course, I absolutely adore anime. I’m also a proud BTS fan!
          <br /><br />
          I’m always looking for new ways to learn and grow in these areas, whether it’s improving my art skills or discovering new shows to watch. When I’m not immersed in creativity, you’ll probably find me relaxing with a good drama or anime, or simply enjoying the little moments that inspire me.
          <br /><br />
          I believe in staying curious and embracing new challenges. One of my biggest goals is to improve my coding skills and enhance my knowledge of programming. One of my biggest accomplishments in life is conquering my fear of frogs. I’m also interested in games, especially mobile games.
        </p>
      </section>

      <section id="skills">
        <h2>Skills</h2>
        <ul>
          <li>HTML</li>
          <li>XAMMP</li>
          <li>CSS</li>
        </ul>
      </section>

      <section id="project">
        <h2>Project</h2>
        <ul>
          <li>Portfolio</li>
          <li>J Meter</li>
          <li>Weather update website</li>
          <li>Networking</li>
        </ul>
      </section>

      <section id="reflection">
        <h2>Reflection</h2>
        <h3>a. What technologies did you use and why?</h3>
        <p>I use mobile phone because I love watching c-drama and another movie</p>
        
        <h3>b. Which parts of the portfolio were easiest for you?</h3>
        <p>For me, reflection and understanding myself are very difficult because I don’t really know myself yet.</p>
        
        <h3>c. Which parts were most challenging?</h3>
        <p>The most challenging part for me is thinking about myself, because I’m still discovering who I am.</p>
        
        <h3>d. What technologies are you most interested in learning?</h3>
        <p>The technology I’m most interested in is mobile technology because it allows me to create applications that people can use every day. I want to learn more about how it works and how to build my own mobile apps.</p>
        
        <h3>e. What kind of applications do you want to build in the future?</h3>
        <p>I want to build a medical application that can help doctors provide better care for their patients and make communication easier.</p>
      </section>

      <footer>
        <p>&copy; 2025 . Shanne</p>
      </footer>
    </div>
  );
};

export default Portfolio;