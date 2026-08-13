import { useEffect, useState } from "react";
import "./App.css";

const API = "http://localhost:5000/api/jobs";

function App() {
  const [jobs, setJobs] = useState([]);
  const [opportunities, setOpportunities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedJob, setSelectedJob] = useState(null);
  const [selectedOpportunity, setSelectedOpportunity] = useState(null);
  const [search, setSearch] = useState("");


  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        setError("");

       const [jobsRes, opportunitiesRes, userSkillsRes] = await Promise.all([
  fetch(`${API}/recommendations/u1`),
  fetch(`${API}/skill-opportunities/u1`),
  fetch(`${API}/skills/u1`)
]);

        if (!jobsRes.ok || !opportunitiesRes.ok || !userSkillsRes.ok) {
          throw new Error("Unable to load graph data");
        }

        const jobsData = await jobsRes.json();
        const opportunitiesData = await opportunitiesRes.json();
        const skillsData = await userSkillsRes.json();

        setJobs(jobsData.jobs || []);
        setOpportunities(opportunitiesData.opportunities || []);
        setSkills(skillsData.skills || []);
      } catch (err) {
        setError("Could not connect to SkillGraph server.");
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  const [skills, setSkills] = useState([]);

  const exploreJob = (job) => {
    setSelectedJob(job);
  };

  const exploreOpportunity = (item) => {
    setSelectedOpportunity(item);
  };


const filteredJobs = jobs.filter((job) => {
  const text = `
    ${job.jobTitle}
    ${job.company}
    ${job.matchingSkills.join(" ")}
  `.toLowerCase();

  return text.includes(search.toLowerCase());
});
  return (
    <div className="app">

      <nav className="navbar">
        <div className="logo">
          <div className="logoIcon">S</div>
          <div>
            <h2>SkillGraph</h2>
            <span>Career Intelligence</span>
          </div>
        </div>

        <div className="status">
          <span className="statusDot"></span>
          Graph Connected
        </div>
      </nav>

      <main className="container">

        <section className="hero">
          <div>
            <span className="eyebrow">YOUR CAREER GRAPH</span>

            <h1>
              Turn your skills into
              <br />
              better opportunities.
            </h1>

            <p>
              Discover jobs and skills connected to your career graph.
            </p>
          </div>
        </section>

        {error && (
          <div className="errorBox">
             {error}
          </div>
        )}

        {/* Stats */}

        <section className="stats">

          <div className="statCard">
            <span className="statIcon">⚡</span>

            <div>
              <strong>{skills.length}</strong>
              <p>Your Skills</p>
            </div>
          </div>

          <div className="statCard">
            <span className="statIcon">💼</span>

            <div>
              <strong>{jobs.length}</strong>
              <p>Recommended Jobs</p>
            </div>
          </div>

          <div className="statCard">
            <span className="statIcon">🧠</span>

            <div>
              <strong>{opportunities.length}</strong>
              <p>Skill Opportunities</p>
            </div>
          </div>

        </section>

        {/* Your Skills */}

        <section className="section">

          <div className="sectionHeader">
            <div>
              <h2>Your Skills</h2>
              <p>Skills currently connected to your profile</p>
            </div>
          </div>

          <div className="skills">
            {skills.map((skill) => (
              <span className="skill" key={skill}>
                {skill}
              </span>
            ))}
          </div>

        </section>

        {/* Career Graph */}

        <section className="section">

          <div className="sectionHeader">
            <div>
              <h2>Career Graph</h2>
              <p>
                Visualizing skills and their connected job opportunities
              </p>
            </div>
          </div>

          <div className="graphBox">

            <div className="graphColumn">

              <div className="graphTitle">
                YOUR SKILLS
              </div>

              {skills.map((skill) => (
                <div
                  className="graphNode skillNode"
                  key={skill}
                >
                  <span className="nodeDot"></span>
                  {skill}
                </div>
              ))}

            </div>

            <div className="graphConnections">

              {jobs.map((job) => (
                <div
                  className="connectionLine"
                  key={job.jobId}
                >
                  <span></span>

                  <div className="arrow">
                    →
                  </div>

                  <span></span>
                </div>
              ))}

            </div>

            <div className="graphColumn">

              <div className="graphTitle">
                JOB OPPORTUNITIES
              </div>

              {jobs.map((job) => (
                <div
                  className="graphNode jobNode"
                  key={job.jobId}
                >
                  <div>
                    <strong>{job.jobTitle}</strong>
                    <small>{job.company}</small>
                  </div>
                </div>
              ))}

            </div>

          </div>

        </section>

        {/* Recommended Jobs */}

        <section className="section">

          <div className="sectionHeader">

            <div>
              <h2>Recommended Jobs</h2>
              <input
  className="searchInput"
  type="text"
  placeholder="Search jobs, companies or skills..."
  value={search}
  onChange={(e) => setSearch(e.target.value)}
/>
              <p>
                Jobs matching your current skill graph
              </p>
            </div>

         <span className="count">
  {filteredJobs.length} matches
</span>

          </div>
          {loading ? (
            <div className="state">
              Loading recommendations...
            </div>
          ) : jobs.length === 0 ? (
            <div className="state">
              No matching jobs found.
            </div>
          ) : (
            <div className="jobGrid">

              {filteredJobs.map((job) => (

                <div
                  className="jobCard"
                  key={job.jobId}
                >

                  <div className="companyLogo">
                    {job.company.charAt(0)}
                  </div>

                  <div className="jobContent">

                    <span className="company">
                      {job.company}
                    </span>

                    <h3>
                      {job.jobTitle}
                    </h3>

                    <div className="tags">

                      {job.matchingSkills.map((skill) => (
                        <span key={skill}>
                          {skill}
                        </span>
                      ))}

                    </div>

                  </div>

                  <button onClick={() => exploreJob(job)}>
                             Explore →
                    </button>

                </div>

              ))}

            </div>
          )}

        </section>

        {/* Skill Opportunities */}

        <section className="section">

          <div className="sectionHeader">

            <div>
              <h2>Skill Opportunities</h2>
              <p>
                Skills connected to your existing expertise
              </p>
            </div>

          </div>

         {loading ? (
  <div className="state">
    <div className="loader"></div>
    <p>Finding the best opportunities for you...</p>
  </div>
) : jobs.length === 0 ?  (
            <div className="state">
              No opportunities found.
            </div>
          ) : (
            <div className="opportunityGrid">

              {opportunities.map((item, index) => (

                <div
  className="opportunityCard"
  key={index}
  onClick={() => exploreOpportunity(item)}
>

                  <div className="connection">

                    <span>
                      Current Skill
                    </span>

                    <div className="line"></div>

                    <span>
                      Related Skill
                    </span>

                  </div>

                  <div className="skillFlow">

                    <strong>
                      React / JavaScript
                    </strong>

                    <span>
                      →
                    </span>

                    <strong>
                      {item.relatedSkill}
                    </strong>

                  </div>

                  <p>
                    Can open opportunities for{" "}
                    <strong>
                      {item.jobTitle}
                    </strong>{" "}
                    at{" "}
                    <strong>
                      {item.company}
                    </strong>.
                  </p>

                </div>

              ))}

            </div>
          )}

        </section>

        {selectedJob && (
          <div className="modalOverlay" onClick={() => setSelectedJob(null)}>
            <div
              className="modal"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                className="closeButton"
                onClick={() => setSelectedJob(null)}
              >
                ×
              </button>

              <span className="company">
                {selectedJob.company}
              </span>

              <h2>{selectedJob.jobTitle}</h2>

              <p className="modalText">
                This job matches your current career skill graph.
              </p>

              <h3>Matching Skills</h3>

              <div className="tags">
                {selectedJob.matchingSkills.map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>

              <button
                className="modalClose"
                onClick={() => setSelectedJob(null)}
              >
                Close
              </button>
            </div>
          </div>
        )}
{selectedOpportunity && (
  <div
    className="modalOverlay"
    onClick={() => setSelectedOpportunity(null)}
  >
    <div
      className="modal"
      onClick={(e) => e.stopPropagation()}
    >
      <button
        className="closeButton"
        onClick={() => setSelectedOpportunity(null)}
      >
        ×
      </button>

      <span className="company">
        Skill Opportunity
      </span>

      <h2>{selectedOpportunity.relatedSkill}</h2>

      <p className="modalText">
        This skill can unlock new career opportunities.
      </p>

      <h3>Related Job</h3>

      <p>
        <strong>{selectedOpportunity.jobTitle}</strong>
      </p>

      <p className="modalText">
        Company: {selectedOpportunity.company}
      </p>

      <button
        className="modalClose"
        onClick={() => setSelectedOpportunity(null)}
      >
        Close
      </button>
    </div>
  </div>
)}
        <footer>
          SkillGraph • Powered by graph relationships
        </footer>

      </main>

    </div>
  );

}
export default App;
