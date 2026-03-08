import path from "path";
import jobs from "../models/jobs.model.js";

export default class MainController {
  layout(req, res) {
    res.render("home");
  }

  renderJobsPage(req, res, next) {
    const categories = ["startup", "product", "it service", "mnc"];
    const cardsData = categories.map((category) => {
      const matchingJobs = jobs.filter((job) => job.companyType === category);
      let formattedTitle = category.charAt(0).toUpperCase() + category.slice(1);
      if (category === "it service") formattedTitle = "IT Service";
      if (category === "mnc") formattedTitle = "MNC";
      return {
        title: formattedTitle,
        totalHiring: matchingJobs.length,
        logos: matchingJobs
          .slice(0, 3)
          .map(
            (job) =>
              `https://ui-avatars.com/api/?name=${job.companyName}&background=random&color=fff&size=80`,
          ),
      };
    });
    res.locals.cards = cardsData;
    next();
  }

  recommendedjob(req, res, next) {
    const topFourJobs = jobs.slice(0, 4).map((job) => {
      return {
        title: job.designation,
        dateOfPost: job.dateOfPost,
        companyName: job.companyName,
        companyLogo: `https://ui-avatars.com/api/?name=${job.companyName}&background=random&color=fff&size=80`,
        location: job.location,
        experience: job.experience,
      };
    });
    res.locals.jobs = topFourJobs;
    res.render("home");
  }
  jobpage(req, res, next) {
    res.render("jobs", { jobs: jobs });
  }

  getNewJobForm(req, res, next) {
    res.render("new-job");
  }

  postNewJob(req, res, next) {
    const {
      companyLogo,
      designation,
      companyName,
      location,
      experience,
      salary,
      employees,
      skills,
      companyType,
      jobCategory,
    } = req.body;

    const newId = jobs.length > 0 ? jobs[jobs.length - 1].id + 1 : 1;

    // Convert skills string to array and clean up
    const skillsArray = skills
      ? skills.split(",").map((skill) => skill.trim())
      : [];

    const newJob = {
      id: newId,
      companyLogo:
        companyLogo ||
        `https://ui-avatars.com/api/?name=${companyName}&background=random&color=fff&size=80`,
      designation,
      companyName,
      location,
      experience,
      salary,
      employees,
      skills: skillsArray,
      dateOfPost: "Just now",
      numberOfApplicants: 0,
      companyType,
      jobCategory,
      recruiterEmail: req.session.userEmail,
      applicants: [], // Array to store { name, phone, resumeUrl }
    };

    jobs.push(newJob);
    res.redirect("/jobs");
  }

  getApplyForm(req, res, next) {
    const id = Number(req.params.id);
    const job = jobs.find((j) => j.id === id);
    if (job) {
      res.render("apply", { job });
    } else {
      res.status(404).send("Job not found");
    }
  }

  postApplication(req, res, next) {
    const id = Number(req.params.id);
    const job = jobs.find((j) => j.id === id);
    if (!job) return res.status(404).send("Job not found");

    const { name, phone } = req.body;
    let resumeUrl = null;
    if (req.file) {
      resumeUrl = req.file.filename;
    }

    // Default to empty applicants array if legacy jobs don't have it
    if (!job.applicants) job.applicants = [];

    job.applicants.push({ name, phone, resumeUrl });
    job.numberOfApplicants++;

    res.redirect("/jobs");
  }

  getApplicants(req, res, next) {
    const id = Number(req.params.id);
    const job = jobs.find((j) => j.id === id);

    if (!job) return res.status(404).send("Job not found");

    // Check if the current user is the recruiter who posted the job
    if (job.recruiterEmail !== req.session.userEmail) {
      return res.status(401).send("Unauthorized to view this job's applicants");
    }

    const applicants = job.applicants || [];
    res.render("applicants", { applicants, job });
  }
}
