const getRecommendedJobs = `
  MATCH (u:User {id: $userId})
        -[:HAS_SKILL]->(s:Skill)
        -[:REQUIRED_FOR]->(j:Job)
        -[:OFFERED_BY]->(c:Company)
  RETURN DISTINCT
    j.id AS jobId,
    j.title AS jobTitle,
    c.name AS company,
    collect(s.name) AS matchingSkills
  ORDER BY jobTitle
`;

const getSkillBasedOpportunities = `
  MATCH (u:User {id: $userId})
        -[:HAS_SKILL]->(s:Skill)
        -[:RELATED_TO]->(related:Skill)
        -[:REQUIRED_FOR]->(j:Job)
        -[:OFFERED_BY]->(c:Company)
  RETURN DISTINCT
    related.name AS relatedSkill,
    j.title AS jobTitle,
    c.name AS company
  ORDER BY relatedSkill, jobTitle
`;

const getUserSkills = `
  MATCH (u:User {id: $userId})
        -[:HAS_SKILL]->(s:Skill)
  RETURN s.name AS skill
  ORDER BY skill
`;
module.exports = {
  getRecommendedJobs,
  getSkillBasedOpportunities,
  getUserSkills
};