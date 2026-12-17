import Link from "next/link";

export default function Page() {
  return (
    <main className="mx-auto max-w-3xl px-6 pb-20 pt-24">
      <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Contact MDDoPractJobs</h1>
      <p className="mt-5 max-w-2xl text-base leading-7">For questions about a listed role, contact the employer using the instructions on its posting. For account access, use the sign-in link on this site.</p>
      <Link className="mt-7 inline-flex font-semibold underline underline-offset-4" href="/">
        Browse practice jobs
      </Link>
    </main>
  );
}
