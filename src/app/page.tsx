import { getGithubStats } from "@/lib/github";
import { profile } from "@/content/profile";
import { CommandPalette } from "@/components/CommandPalette";
import { Footer } from "@/components/Footer";
import { TopBar } from "@/components/TopBar";
import { Contact } from "@/components/sections/Contact";
import { GithubSection } from "@/components/sections/GithubSection";
import { Highlights } from "@/components/sections/Highlights";
import { Intro } from "@/components/sections/Intro";
import { Journey } from "@/components/sections/Journey";
import { Projects } from "@/components/sections/Projects";
import { Stack } from "@/components/sections/Stack";

export const revalidate = 21600;

export default async function Home() {
  const stats = await getGithubStats(profile.github);

  return (
    <>
      <CommandPalette />
      <TopBar />
      <div className="mx-auto max-w-[47rem] px-4 sm:px-6">
        <Intro />
        <main>
          <Projects />
          <Highlights />
          <Journey />
          <GithubSection stats={stats} />
          <Stack />
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  );
}
