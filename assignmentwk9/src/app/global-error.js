//error pages are client components
//this is an error page for the whole app

"use client";
import Link from "next/link";

export default function ErrorPage({ error }) {
  return (
    <>
      <h1>TComputer says no.</h1>
      <h2>You had to go and break didn't you? You lil rebel rouser. ⚠️</h2>
      <p>{error.message}</p>
      <Link href={"/"} className="text-purple-400">
        Go home
      </Link>
    </>
  );
}
