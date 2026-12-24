import { ImageResponse } from "next/og";
import { agentProject, profile } from "@/content/profile";

export const alt = `${profile.name}. ${profile.pitch}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** The card shown when the site is shared. Colours match the dark theme in globals.css. */
export default function OpengraphImage() {
  const tasks = agentProject.results.rows[0];
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, background: "#0a0d12", color: "#e6ebf2" }}>
        <div style={{ display: "flex", fontSize: 28, color: "#ffa742" }}>{`[ ${profile.handle} ]`}</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 76, letterSpacing: -2 }}>{profile.name}</div>
          <div style={{ display: "flex", marginTop: 20, fontSize: 38, lineHeight: 1.3 }}>{profile.pitch}</div>
        </div>
        <div style={{ display: "flex", borderTop: "2px solid #263040", paddingTop: 28, fontSize: 28, color: "#98a5b8" }}>
          {`${agentProject.name}, a telesales agent with memory: ${tasks.with} test tasks completed, ${tasks.without} without memory`}
        </div>
      </div>
    ),
    size,
  );
}
