import { JobDetail } from "@/components/careers/JobDetail";

type JobsData = {
  [key: string]: {
    title: string;
    jobDescription: string[];
    requirements: string[];
    benefits: string[];
    location: string;
    email: string;
    salary: string;
  };
};

export default async function JobDetailPage({ params }: { params: Promise<{ slug: string; locale: string }> }) {
  const { slug, locale } = await params;

  // Import jobs translation file based on locale
  const jobsData = await import(`@/messages/careers-jobs-${locale}.json`).then(
    (mod) => mod.default as JobsData
  );

  const job = jobsData[slug];

  if (!job) {
    return (
      <main className="flex min-h-screen items-center justify-center">
        <p className="text-lg text-gray-500">Job not found</p>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-white">
      <JobDetail
        title={job.title}
        jobDescription={job.jobDescription}
        requirements={job.requirements}
        benefits={job.benefits}
        location={job.location}
        email={job.email}
        salary={job.salary}
        applyLink={`/${locale}/careers/${slug}/apply`}
      />
    </main>
  );
}
