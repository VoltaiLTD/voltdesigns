const PAST_JOBS = [
  {
    type: "image" as const,
    src: "/past-jobs/job-1.jpg",
    title: "ACP Cladding Installation",
    location: "Port Harcourt",
    description:
      "Full Exterior Cladding Installation At The SALVATION MINISTRIES HAND OF GOD CATHEDRAL Port Harcourt.",
  },
   {
    type: "image" as const,
    src: "/past-jobs/job-2.jpg",
    title: "ACP Cladding Installation",
    location: "Port Harcourt",
    description:
      "Full Exterior Cladding Installation At The SALVATION MINISTRIES HAND OF GOD CATHEDRAL Port Harcourt.",
  },
   {
    type: "image" as const,
    src: "/past-jobs/job-3.jpg",
    title: "Auditorium Acoustic Treatment",
    location: "Port Harcourt",
    description:
      "Full interior acoustic panel installation and echo control treatment tailored for clear speech and balanced sound at the SALVATION MINISTRIES HAND OF GOD CATHEDRAL Port Harcourt.",
  },
   {
    type: "image" as const,
    src: "/past-jobs/job-4.jpg",
    title: "WPC Floated Panel Installation",
    location: "Port Harcourt",
    description:
      "WPC FLOATED PANEL INSTALLATION AT THE SALVATION MINISTRIES HAND OF GOD CATHEDRAL Port Harcourt.",
  },
   {
    type: "image" as const,
    src: "/past-jobs/job-5.jpg",
    title: "WPC Floated Panel And ACP Cladding Installation",
    location: "Port Harcourt",
    description:
      "Full WPC Floated Panel And ACP Cladding Installation At Furniture House Port Harcourt.",
  },
   {
    type: "image" as const,
    src: "/past-jobs/job-6.jpg",
    title: "Family Poolside ACP Cladding Installation",
    location: "Lagos",
    description:
      "Family Poolside ACP Cladding Installation in Lagos.",
  },
   {
    type: "image" as const,
    src: "/past-jobs/job-7.jpg",
    title: "Auditorium Acoustic Treatment",
    location: "Port Harcourt",
    description:
      "Full interior acoustic panel installation and echo control treatment tailored for clear speech and balanced sound at the SALVATION MINISTRIES HAND OF GOD CATHEDRAL YOUTH CHURCH Port Harcourt.",
  },
   {
    type: "image" as const,
    src: "/past-jobs/job-8.jpg",
    title: "Auditorium Acoustic Treatment",
    location: "Port Harcourt",
    description:
      "Full interior acoustic suspended ceiling, and echo control treatment tailored for clear speech and balanced sound.",
  },
   {
    type: "image" as const,
    src: "/past-jobs/job-9.jpg",
    title: "REFLECTOR PANEL INSTALLATION",
    location: "Port Harcourt",
    description:
      "Full interior reflector panel installation and echo control treatment tailored for clear speech and balanced sound at the SALVATION MINISTRIES HAND OF GOD CATHEDRAL .",
  },
   {
    type: "image" as const,
    src: "/past-jobs/job-10.jpg",
    title: "REFLECTOR PANEL INSTALLATION",
    location: "Port Harcourt",
    description:
      "Full interior reflector panel installation and echo control treatment tailored for clear speech and balanced sound at the SALVATION MINISTRIES HAND OF GOD CATHEDRAL .",
  },
   {
    type: "image" as const,
    src: "/past-jobs/job-11.jpg",
    title: "SUSPENDED CEILING INSTALLATION",
    location: "Port Harcourt",
    description:
      "Full interior suspended ceiling installation and echo control treatment tailored for clear speech and balanced sound at the SALVATION MINISTRIES HAND OF GOD CATHEDRAL .",
  },
   {
    type: "image" as const,
    src: "/past-jobs/job-12.jpg",
    title: "Profile lighting installation",
    location: "Port Harcourt",
    description:
      "interior profile lighting installation",
  },
   {
    type: "image" as const,
    src: "/past-jobs/job-13.jpg",
    title: "Profile lighting installation",
    location: "Port Harcourt",
    description:
      "interior profile lighting installation",
  },
   {
    type: "image" as const,
    src: "/past-jobs/job-14.jpg",
    title: "Auditorium Acoustic Treatment",
    location: "Port Harcourt",
    description:
      "Full rockwool fiberglass  installation forcecho control treatment tailored for clear speech and balanced sound at the SALVATION MINISTRIES HAND OF GOD CATHEDRAL .",
  },
   {
    type: "image" as const,
    src: "/past-jobs/job-15.jpg",
    title: "Auditorium Acoustic Treatment",
    location: "Port Harcourt",
    description:
      "Full interior acoustic panel installation and echo control treatment tailored for clear speech and balanced sound.",
  },
   {
    type: "image" as const,
    src: "/past-jobs/job-16.jpg",
    title: "Auditorium Acoustic Treatment",
    location: "Port Harcourt",
    description:
      "Full interior acoustic panel installation and echo control treatment tailored for clear speech and balanced sound.",
  },
   {
    type: "image" as const,
    src: "/past-jobs/job-17.jpg",
    title: "Auditorium Acoustic Treatment",
    location: "Port Harcourt",
    description:
      "Full interior acoustic panel installation and echo control treatment tailored for clear speech and balanced sound.",
  },
   {
    type: "image" as const,
    src: "/past-jobs/job-18.jpg",
    title: "Auditorium Acoustic Treatment",
    location: "Port Harcourt",
    description:
      "Full interior acoustic panel installation and echo control treatment tailored for clear speech and balanced sound.",
  },
  {
    type: "video" as const,
    src: "/past-jobs/job-2.mp4",
    title: "Exterior ACP Cladding",
    location: "Lagos",
    description:
      "Precision Aluminium Composite Panel cladding with clean architectural seams and weather-resistant finishing.",
  },
  // Copy and paste a block above to add more jobs
];

export default function PastJobsPage() {
  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-12 md:px-6">
      <h1 className="text-3xl font-semibold">Past Jobs</h1>
      <p className="mt-2 max-w-2xl text-white/70">
        Completed ACP, WPC, CNC, and acoustic installation projects.
      </p>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {PAST_JOBS.map((job, index) => (
          <div
            key={index}
            className="card overflow-hidden rounded-xl border border-white/10"
          >
            {job.type === "video" ? (
              <video
                src={job.src}
                controls
                playsInline
                preload="metadata"
                className="h-72 w-full object-cover"
              />
            ) : (
              <img
                src={job.src}
                alt={job.title}
                className="h-72 w-full object-cover"
              />
            )}

            <div className="p-4">
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-lg font-semibold">{job.title}</h2>
                {job.location && (
                  <span className="text-xs text-white/50">{job.location}</span>
                )}
              </div>
              <p className="mt-2 text-sm text-white/70">{job.description}</p>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}