"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

// TODO: add some security checks here ;)
// In a production app, you probably don't want to allow just anyone
// to hit these endpoints and cause revalidations

export async function revalidateAndRedirectHome() {
  revalidatePath("/");
  redirect("/");
}

export async function revalidateAndRedirectToPost(postId: string) {
  revalidatePath(`/post/${postId}`);
  redirect(`/post/${postId}`);
}
