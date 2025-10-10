import Link from "next/link";

import {
  UserButton,
  SignedIn,
  SignedOut,
  SignInButton,
  SignUpButton,
} from "@clerk/nextjs";

//this auth property contains the user's data object (you can check this in you clerk application > Users > Click on a user > Show JSON)
import { auth } from "@clerk/nextjs/server";

export default async function Header() {
  //auth is async
  // we can use it to destructure the userId that clerk creates on sign-up
  const { userId } = await auth();

  return (
    <>
      <nav>
        <Link href={"/"}>Home</Link>
        <Link href={"/posts"}>Posts</Link>
      </nav>
      {/* we are conditionally rendering these buttons depending on the user being authenticated or not */}
      <SignedIn>
        <UserButton />
        <p>Welcome!</p>
      </SignedIn>
      <SignedOut>
        <SignInButton>
          <button>Sign in here</button>
        </SignInButton>
        <SignUpButton>
          <button>Sign up here</button>
        </SignUpButton>
      </SignedOut>

      <header>
        <nav className="flex gap-y-2 p-2">
          <Link
            className="p-6 text-(--link-colour) hover:bg-(--accent-colour)"
            href={"/"}
          >
            Timeline
          </Link>
          <Link
            className="p-6 text-(--link-colour) hover:bg-(--accent-colour)"
            href={"/posts"}
          >
            Profile
          </Link>
          <Link
            className="p-6 text-(--link-colour) hover:bg-(--accent-colour)"
            href={"/posts/add-post"}
          ></Link>
        </nav>
      </header>
    </>
  );
}
