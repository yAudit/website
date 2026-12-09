"use client";

import { useEffect } from "react";

// Temporary, until the contact form can create Pipedrive leads itself:
// requests go through the sales team's Pipedrive web form. netlify.toml
// redirects direct visits to /contact-us; this covers clicks inside the site,
// which Next.js renders without asking Netlify. Remove both, and put
// <ContactUs /> back in src/app/contact-us/page.tsx, to bring the form back.
const PIPEDRIVE_FORM_URL =
  "https://webforms.pipedrive.com/f/5XaabZ5BFgHg2RJHPT8ZiKZVSXmFdVF2upwhSqThXL4DD1HR1uR9aYA7bxqABdPnLt";

export default function PipedriveRedirect() {
  // replace, so Back returns to the page the visitor came from.
  useEffect(() => {
    window.location.replace(PIPEDRIVE_FORM_URL);
  }, []);

  return (
    <div className="mx-6 my-16 lg:mx-[20vw]">
      <h1 className="md:leading-normal sm:leading-normal lg:leading-tight lg:text-5xl md:text-3xl sm:text-3xl font-bold">
        Contact
      </h1>
      <p className="mt-4 text-xl text-zinc-500">
        Opening our request form&hellip; If it doesn&apos;t open,{" "}
        <a href={PIPEDRIVE_FORM_URL} className="text-deepblue underline">
          use this link
        </a>
        .
      </p>
    </div>
  );
}
