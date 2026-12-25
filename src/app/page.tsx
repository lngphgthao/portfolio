import { getGithubStats } from "@/lib/github";
import { profile } from "@/content/profile";
import { Page } from "@/components/Page";
import { Contact } from "@/components/sections/Contact";
import { Intro } from "@/components/sections/Intro";
import { Journey } from "@/components/sections/Journey";
import { Projects } from "@/components/sections/Projects";
import { Skills } from "@/components/sections/Skills";

export const revalidate = 21600;

export default async function Home() {
  const stats = await getGithubStats(profile.github);

  return (
    <Page home>
      <Intro />
      <Projects stats={stats} />
      <Skills />
      <Journey />
      <Contact />
    </Page>
  );
}
