require("dotenv").config();

const driver = require("../config/database");

const seedDatabase = async () => {
  const session = driver.session();

  try {
    await session.run(`
      MATCH (n)
      DETACH DELETE n
    `);

    await session.run(`
      CREATE
        (u:User {
          id: "u1",
          name: "Aditya",
          email: "aditya@example.com"
        }),

        (s1:Skill {id: "s1", name: "React"}),
        (s2:Skill {id: "s2", name: "JavaScript"}),
        (s3:Skill {id: "s3", name: "Node.js"}),
        (s4:Skill {id: "s4", name: "MongoDB"}),
        (s5:Skill {id: "s5", name: "TypeScript"}),

        (p1:Project {
          id: "p1",
          name: "Spotify Clone"
        }),

        (j1:Job {
          id: "j1",
          title: "Frontend Developer"
        }),

        (j2:Job {
          id: "j2",
          title: "Full Stack Developer"
        }),

        (c1:Company {
          id: "c1",
          name: "Wexa AI"
        }),

        (c2:Company {
          id: "c2",
          name: "TechNova"
        })
    `);

    await session.run(`
      MATCH
        (u:User {id: "u1"}),
        (react:Skill {id: "s1"}),
        (js:Skill {id: "s2"}),
        (node:Skill {id: "s3"}),
        (mongo:Skill {id: "s4"}),
        (ts:Skill {id: "s5"}),
        (p:Project {id: "p1"}),
        (j1:Job {id: "j1"}),
        (j2:Job {id: "j2"}),
        (c1:Company {id: "c1"}),
        (c2:Company {id: "c2"})

      CREATE
        (u)-[:HAS_SKILL]->(react),
        (u)-[:HAS_SKILL]->(js),
        (u)-[:HAS_SKILL]->(node),
        (u)-[:HAS_SKILL]->(mongo),

        (u)-[:WORKED_ON]->(p),

        (p)-[:USES]->(react),
        (p)-[:USES]->(node),
        (p)-[:USES]->(mongo),

        (react)-[:RELATED_TO]->(ts),
        (js)-[:RELATED_TO]->(ts),

        (react)-[:REQUIRED_FOR]->(j1),
(js)-[:REQUIRED_FOR]->(j1),
(ts)-[:REQUIRED_FOR]->(j1),

(react)-[:REQUIRED_FOR]->(j2),
(js)-[:REQUIRED_FOR]->(j2),
(node)-[:REQUIRED_FOR]->(j2),
(mongo)-[:REQUIRED_FOR]->(j2),
(ts)-[:REQUIRED_FOR]->(j2),

        (j1)-[:OFFERED_BY]->(c1),
        (j2)-[:OFFERED_BY]->(c2)
    `);

    console.log("✅ Database seeded successfully!");
  } catch (error) {
    console.error("❌ Seed failed:", error.message);
  } finally {
    await session.close();
    await driver.close();
  }
};

seedDatabase();