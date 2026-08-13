const express = require("express");
const driver = require("../config/database");


const {
  getRecommendedJobs,
  getSkillBasedOpportunities,
  getUserSkills
} = require("../queries/graphQueries");

const router = express.Router();

router.get("/recommendations/:userId", async (req, res) => {
  const session = driver.session();

  try {
    const result = await session.run(getRecommendedJobs, {
      userId: req.params.userId
    });

    const jobs = result.records.map((record) => ({
      jobId: record.get("jobId"),
      jobTitle: record.get("jobTitle"),
      company: record.get("company"),
      matchingSkills: record.get("matchingSkills")
    }));

    res.json({
      success: true,
      count: jobs.length,
      jobs
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch job recommendations"
    });
  } finally {
    await session.close();
  }
});
router.get("/skill-opportunities/:userId", async (req, res) => {
  const session = driver.session();

  try {
    const result = await session.run(getSkillBasedOpportunities, {
      userId: req.params.userId
    });

    const opportunities = result.records.map((record) => ({
      relatedSkill: record.get("relatedSkill"),
      jobTitle: record.get("jobTitle"),
      company: record.get("company")
    }));

    res.json({
      success: true,
      count: opportunities.length,
      opportunities
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch skill opportunities"
    });
  } finally {
    await session.close();
  }
});
router.get("/skills/:userId", async (req, res) => {
  const session = driver.session();

  try {
    const result = await session.run(getUserSkills, {
      userId: req.params.userId
    });

    const skills = result.records.map((record) => record.get("skill"));

    res.json({
      success: true,
      count: skills.length,
      skills
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch user skills"
    });
  } finally {
    await session.close();
  }
});

module.exports = router;