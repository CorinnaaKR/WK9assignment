//TODO: I want the user to create a profile using a form - add a nickname, bio ect.

//when the user signs up clerk creates a userId
//userId doesnt exist until the user has signed up
//redirects ---> use to improve user flow
//make sure clerk redirects are in the .env file (CLERK REDIRECTS ONLY)

export default function createProfilePage() {
  //build form for user to insert their details
  //in input values will be stroed in the users tables, including the clerk userId (auth()., currentUser()) ---> in users table, make clerk id the primary key -

  return (
    <>
      <h1>Create your profile</h1>
    </>
  );
}

//once profile created redirect to posts timeline or personal profile
