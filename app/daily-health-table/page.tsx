import type { Metadata } from "next";
import { PageShell } from "@/components/Header";

export const metadata: Metadata = { title: "daily-health-table", robots: { index: false } };

// Privacy and terms for a private script; API providers ask for such a URL. Linked nowhere on purpose.
export default function DailyHealthTable() {
  return (
    <PageShell>
      <article>
        <h1>daily-health-table</h1>
        <p>A private script for my own use only. It is not offered to anyone else.</p>
        <h2>Privacy</h2>
        <p>
          It reads my own daily health data and stores it in my own files, including my personal cloud storage. Nothing
          is sold or shared with anyone else. I can delete the files and withdraw the script&apos;s access at any time.
        </p>
        <h2>Terms</h2>
        <p>
          There is no service for other people to use. The script comes without any warranty, also on behalf of third
          party service providers, who are not liable for any damages.
        </p>
        <h2>Contact</h2>
        <p>
          <a href="mailto:hello@plundergames.de">hello@plundergames.de</a>
        </p>
      </article>
    </PageShell>
  );
}
