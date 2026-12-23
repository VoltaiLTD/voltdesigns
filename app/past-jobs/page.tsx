"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

type PastJob = {
  type: "image" | "video";
  src: string;
  title: string;
  location?: string;
  description: string;
};

const PAST_JOBS: PastJob[] = [
  {
    type: "image",
    src: "/past-jobs/job-1.jpg",
    title: "ACP Cladding Installation",
    location: "Port Harcourt",
    description:
      "Full Exterior Cladding Installation At The SALVATION MINISTRIES HAND OF GOD CATHEDRAL Port Harcourt.",
  },
  {
    type: "image",
    src: "/past-jobs/job-2.jpg",
    title: "ACP Cladding Installation",
    location: "Port Harcourt",
    description:
      "Full Exterior Cladding Installation At The SALVATION MINISTRIES HAND OF GOD CATHEDRAL Port Harcourt.",
  },
  {
    type: "image",
    src: "/past-jobs/job-3.jpg",
    title: "Auditorium Acoustic Treatment",
    location: "Port Harcourt",
    description:
      "Full interior acoustic panel installation and echo control treatment tailored for clear speech and balanced sound at the SALVATION MINISTRIES HAND OF GOD CATHEDRAL Port Harcourt.",
  },
  {
    type: "image",
    src: "/past-jobs/job-4.jpg",
    title: "WPC Floated Panel Installation",
    location: "Port Harcourt",
    description:
      "WPC FLOATED PANEL INSTALLATION AT THE SALVATION MINISTRIES HAND OF GOD CATHEDRAL Port Harcourt.",
  },
  {
    type: "image",
    src: "/past-jobs/job-5.jpg",
    title: "WPC Floated Panel And ACP Cladding Installation",
    location: "Port Harcourt",
    description:
      "Full WPC Floated Panel And ACP Cladding Installation At Furniture House Port Harcourt.",
  },
  {
    type: "image",
    src: "/past-jobs/job-6.jpg",
    title: "Family Poolside ACP Cladding Installation",
    location: "Lagos",
    description:
      "Family Poolside ACP Cladding Installation in Lagos.",
  },
  {
    type: "image",
    src: "/past-jobs/job-7.jpg",
    title: "Auditorium Acoustic Treatment",
    location: "Port Harcourt",
    description:
      "Full interior acoustic panel installation and echo control treatment tailored for clear speech and balanced sound at the SALVATION MINISTRIES HAND OF GOD CATHEDRAL YOUTH CHURCH Port Harcourt.",
  },
  {
    type: "image",
    src: "/past-jobs/job-8.jpg",
    title: "Auditorium Acoustic Treatment",
    location: "Port Harcourt",
    description:
      "Full interior acoustic suspended ceiling, and echo control treatment tailored for clear speech and balanced sound.",
  },
  {
    type: "image",
    src: "/past-jobs/job-9.jpg",
    title: "REFLECTOR PANEL INSTALLATION",
    location: "Port Harcourt",
    description:
      "Full interior reflector panel installation and echo control treatment tailored for clear speech and balanced sound at the SALVATION MINISTRIES HAND OF GOD CATHEDRAL.",
  },
  {
    type: "image",
    src: "/past-jobs/job-10.jpg",
    title: "REFLECTOR PANEL INSTALLATION",
    location: "Port Harcourt",
    description:
      "Full interior reflector panel installation and echo control treatment tailored for clear speech and balanced sound at the SALVATION MINISTRIES HAND OF GOD CATHEDRAL.",
  },
  {
    type: "image",
    src: "/past-jobs/job-11.jpg",
    title: "SUSPENDED CEILING INSTALLATION",
    location: "Port Harcourt",
    description:
      "Full interior suspended ceiling installation and echo control treatment tailored for clear speech and balanced sound at the SALVATION MINISTRIES HAND OF GOD CATHEDRAL.",
  },
  {
    type: "image",
    src: "/past-jobs/job-12.jpg",
    title: "Profile lighting installation",
    location: "Port Harcourt",
    description: "Interior profile lighting installation.",
  },
  {
    type: "image",
    src: "/past-jobs/job-13.jpg",
    title: "Profile lighting installation",
    location: "Port Harcourt",
    description: "Interior profile lighting installation.",
  },
  {
    type: "image",
    src: "/past-jobs/job-14.jpg",
    title: "Auditorium Acoustic Treatment",
    location: "Port Harcourt",
    description:
      "Full rockwool fiberglass installation for echo control treatment tailored for clear speech and balanced sound at the SALVATION MINISTRIES HAND OF GOD CATHEDRAL.",
  },
  {
    type: "image",
    src: "/past-jobs/job-15.jpg",
    title: "Auditorium Acoustic Treatment",
    location: "Port Harcourt",
    description:
      "Full interior acoustic panel installation and echo control treatment tailored for clear speech and balanced sound.",
  },
  {
    type: "image",
    src: "/past-jobs/job-16.jpg",
    title: "Auditorium Acoustic Treatment",
    location: "Port Harcourt",
    description:
      "Full interior acoustic panel installation and echo control treatment tailored for clear speech and balanced sound.",
  },
  {
    type: "image",
    src: "/past-jobs/job-17.jpg",
    title: "Auditorium Acoustic Treatment",
    location: "Port Harcourt",
    description:
      "Full interior acoustic panel installation and echo control treatment tailored for clear speech and balanced sound.",
  },
  {
    type: "image",
    src: "/past-jobs/job-18.jpg",
    title: "Auditorium Acoustic Treatment",
    location: "Port Harcourt",
    description:
      "Full interior acoustic panel installation and echo control treatment tailored for clear speech and balanced sound.",
  },
  {
    type: "video",
    src: "/past-jobs/job-2.mp4",
    title: "Exterior ACP Cladding",
    location: "Lagos",
    description:
      "Precision Aluminium Composite Panel cladding with clean architectural seams and weather-resistant finishing.",
  },
  // Copy and paste a block above to add more jobs
];

export default function PastJobsPage() {
  const [activeJob, setActiveJob] = useState<PastJob | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveJob(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-12 md:px-6">
      <h1 className="text-3xl font-semibold">Past Jobs</h1>
      <p className="mt-2 max-w-2xl text-white/70">
        Completed ACP, WPC, CNC, and acoustic installation projects. Click any
        project to view full details.
      </p>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {PAST_JOBS.map((job, index) => (
          <button
            key={index}
            type="button"
            onClick={() => setActiveJob(job)}
            className="card group text-left overflow-hidden rounded-xl border border-white/10 transition hover:border-amber-400/60"
          >
            <div className="overflow-hidden bg-black">
              {job.type === "video" ? (
                <video
                  src={job.src}
                  muted
                  playsInline
                  preload="metadata"
                  className="h-72 w-full object-cover"
                />
              ) : (
                <img
                  src={job.src}
                  alt={job.title}
                  className="h-72 w-full object-cover transition duration-300 group-hover:scale-105"
                />
              )}
            </div>

            <div className="p-4">
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-lg font-semibold text-white">{job.title}</h2>
                {job.location && (
                  <span className="shrink-0 text-xs text-amber-300/80">
                    {job.location}
                  </span>
                )}
              </div>
              <p className="mt-2 line-clamp-2 text-sm text-white/70">
                {job.description}
              </p>
            </div>
          </button>
        ))}
      </div>

      {/* Expanded Job Detail Modal */}
      {activeJob && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          onClick={() => setActiveJob(null)}
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden rounded-2xl border border-white/15 bg-neutral-950 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveJob(null)}
              aria-label="Close modal"
              className="absolute right-4 top-4 z-10 rounded-full bg-black/70 px-3 py-1 text-sm text-white hover:bg-black"
            >
              ✕
            </button>

            <div className="flex max-h-[65vh] w-full items-center justify-center bg-black">
              {activeJob.type === "video" ? (
                <video
                  src={activeJob.src}
                  controls
                  autoPlay
                  playsInline
                  className="max-h-[65vh] w-full object-contain"
                />
              ) : (
                <img
                  src={activeJob.src}
                  alt={activeJob.title}
                  className="max-h-[65vh] w-full object-contain"
                />
              )}
            </div>

            <div className="flex flex-col justify-between gap-4 p-6 sm:flex-row sm:items-center">
              <div>
                <h2 className="text-xl font-semibold text-white">
                  {activeJob.title}
                </h2>
                {activeJob.location && (
                  <p className="mt-0.5 text-sm text-amber-300/90">
                    {activeJob.location}
                  </p>
                )}
                <p className="mt-2 max-w-2xl text-sm text-white/75">
                  {activeJob.description}
                </p>
              </div>

              <Link
                href="/get-a-quote"
                className="shrink-0 rounded-xl bg-amber-500 px-5 py-2.5 text-center text-sm font-medium text-black transition hover:bg-amber-400"
              >
                Request Similar Job
              </Link>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
