import { redirect } from "next/navigation";

export default function LegacySentimentRedirectPage() {
  redirect("/projects/twitter-sentiment-analysis");
}
