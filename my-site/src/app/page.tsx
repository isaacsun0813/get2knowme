import Link from "next/link";
import { SUMMARY } from "./site";
import WorldExperience from "./WorldExperience";

// The globe is drawn by scripts, so its HTML is nearly empty. The link and the
// noscript text give keyboards, crawlers and AI agents a way to the plain page.
export default function Home() {
  return (
    <>
      <Link className="skip-link" href="/simple" prefetch={false}>
        Read the whole site on one plain page
      </Link>
      <noscript>
        <div className="no-script">
          <p>{SUMMARY}</p>
          <p>
            The globe needs JavaScript, but{" "}
            <a href="/simple">everything is on one plain page</a> too.
          </p>
        </div>
      </noscript>
      <WorldExperience />
    </>
  );
}
