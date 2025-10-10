//TODO: I want the user to create a profile using a form - add a nickname, bio ect.

//when the user signs up clerk creates a userId
//userId doesnt exist until the user has signed up
//redirects ---> use to improve user flow
//make sure clerk redirects are in the .env file (CLERK REDIRECTS ONLY)

import { auth } from "@clerk/nextjs/server";

export default function createProfilePage() {
  //build form for user to insert their details
  //in input values will be stroed in the users tables, including the clerk userId (auth()., currentUser()) ---> in users table, make clerk id the primary key -

  async function handleSubmit(formData) {
    "use server";

    const { userId } = await auth();

    console.log(formData);

    const formValues = {
      username: formData.get("username"),
      about: formData.get("about"),
      interests: formData.get("interests"),
    };

    console.log(formValues);

    // insert userId from auth
    db.query(
      `INSERT INTO users (username, about, interests, clerkId) VALUES($1, $2, $3)`,
      [formValues.username, formValues.about, formValues.interests, userId]
    );

    revalidatePath("/createProfile");

    redirect("posts");
  }

  return (
    <>
      <h1>Create your profile</h1>
      <form action={handleSubmit}>
        <fieldset>
          <legend>Tell us about yourself</legend>
          <label htmlFor="username">Username: </label>
          <input type="text" name="username" required />
          <label htmlFor="about">About You: </label>
          <input type="text" name="about" required />
          <label htmlFor="Interests">Interests: </label>
          <input type="text" name="interests" required />
        </fieldset>
        <button type="submit">Submit</button>
      </form>
    </>
  );
}

//once profile created redirect to posts timeline or personal profile
