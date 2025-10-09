//TODO: RENDER A FORM FOR THE USER TO CREATE NEW POSTS

import { db } from "@utils/dbConnection";
import Link from "next/link";
import { revalidatePath } from "next/cache";

//creating a function to handle new posts being put on the page using the server
export default function NewPostPage() {
  async function handleSumbit(formData) {
    "use server";
    console.log(formData);

    //creating a variable to sort my form data in when its been submitted
    const formValues = {
      name: formData.get("name"),
      post: formData.get("post"),
      tags: formData.get("tags"),
    };
    console.log(formValues);

    //inserting data into the table

    db.query("INSERT INTO posts (name, post, tags) VALUES($1, $2, $3)", [
      formValues.name,
      formValues.post,
      formValues.tags,
    ]);
  }
}
