"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import FuzzyCritter from "@/components/ui/fuzzy-critter";

const CritterChat = dynamic(() => import("@/components/CritterChat"), { ssr: false });

const COLORS: [string, string] = ["#8BC43D", "#b9e068"];
const TINT = "from-[#e9f4d6] to-[#d9edbd]";

/**
 * The studio mascot in the About section: a fluffy green ball whose eyes follow the cursor. Pressing it opens a small
 * chat where it answers quick questions about Webixus and helps people find the right service. It stays in place:
 * big beside the text on desktop, small at the end of the section on phones and tablets. The chat code is only
 * fetched the first time it is opened.
 */
export default function AboutMascot() {
  const [chat, setChat] = useState(false);
  const look = { shape: "ball" as const, eyes: "pills" as const, colors: COLORS, scale: 1 };
  return (
    <>
      {/* Desktop: beside the About text */}
      <div className="float-slow pointer-events-none absolute left-[144px] top-[227px] hidden lg:block" style={{ width: 433, height: 563 }}>
        <FuzzyCritter
          shape="ball"
          colors={COLORS}
          eyes="pills"
          eyeColor="#0A0A0A"
          fur={1.35}
          gaze={2.8}
          strands={15000}
          size={433}
          seed={7}
          onActivate={() => setChat(true)}
          label="Ask the Webixus studio mascot a question"
          className="left-0 top-0"
        />
        {!chat && (
          <div aria-hidden className="pointer-events-none absolute" style={{ left: 300, top: 70 }}>
            <div className="crit-bubble whitespace-nowrap" style={{ maxWidth: 300, fontSize: 16 }}>
              <span className="crit-slot"><span className="crit-dots"><i /><i /><i /></span></span>
              <span className="crit-slot">Need a quick answer?</span>
              <span className="crit-slot"><span className="crit-dots"><i /><i /><i /></span></span>
              <span className="crit-slot">Looking for something? Ask me.</span>
            </div>
          </div>
        )}
      </div>

      {/* Phones and tablets: small, at the end of the section, in the normal flow */}
      <div className="mt-10 flex items-end gap-3 lg:hidden">
        <div className="relative shrink-0" style={{ width: 96, height: 125 }}>
          <FuzzyCritter
            shape="ball"
            colors={COLORS}
            eyes="pills"
            eyeColor="#0A0A0A"
            fur={1.3}
            gaze={2}
            size={96}
            strands={6500}
            seed={7}
            onActivate={() => setChat(true)}
            label="Ask the Webixus studio mascot a question"
            className="left-0 top-0"
          />
        </div>
        <p className="mb-6 rounded-[18px] rounded-bl-[4px] bg-[#f3f5ee] px-4 py-2.5 text-[15px] leading-[21px] text-[#2b2f2a]">Need a quick answer? Tap me and ask.</p>
      </div>

      {chat && (
        <CritterChat
          solution={{ id: "studio", title: "Webixus", label: "AI Studio" }}
          tint={TINT}
          look={look}
          greeting="Hi I am the Webixus studio mascot. Need a quick answer or looking for something? Ask me and I will help you find it."
          suggestions={["What does Webixus do?", "Which service is right for me?", "Show me your work", "How do we get started?"]}
          onClose={() => setChat(false)}
        />
      )}
    </>
  );
}
