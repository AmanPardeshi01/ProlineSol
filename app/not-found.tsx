import Link from "next/link";
import { Gear } from "@/components/Gear";

export default function NotFound() {
  return (
    <section className="hero-bg on-dark relative flex min-h-screen items-center overflow-hidden">
      <Gear
        teeth={22}
        className="animate-gear pointer-events-none absolute -right-24 top-10 w-[30rem] text-white/[0.07]"
      />
      <div className="container-x relative py-32 text-center">
        <p className="font-display text-7xl font-bold text-leaf sm:text-9xl">404</p>
        <h1 className="mt-4 text-3xl sm:text-4xl">This page is not on the line</h1>
        <p className="mx-auto mt-4 max-w-md">
          The page you are looking for does not exist or has moved.
        </p>
        <Link href="/" className="btn btn-green mt-9">
          Back to Home
        </Link>
      </div>
    </section>
  );
}
