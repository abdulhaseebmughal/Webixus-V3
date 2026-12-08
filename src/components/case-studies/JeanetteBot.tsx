import ClientBot from "@/components/case-studies/ClientBot";

/**
 * The studio's fluffy green mascot, living in the Stallyckan story. It knows Jeanette's story and nothing else
 * (scope "jeanette" in /api/critter).
 */
export default function JeanetteBot() {
  return (
    <ClientBot
      scope="jeanette"
      title="Jeanette Kobilsek"
      label="Stallyckan i Mark"
      look={{ shape: "ball", colors: ["#8BC43D", "#b9e068"], eyes: "pills", eyeColor: "#0A0A0A", scale: 1, tint: "from-[#e9f4d6] to-[#d9edbd]" }}
      bubble={["Want to know Jeanette?", "Tap me and ask"]}
      ariaLabel="Ask the Stallyckan guide about Jeanette"
      greeting="Hi I am the Stallyckan guide. Ask me anything about Jeanette and her farm."
      suggestions={["Who is Jeanette?", "What is Stallyckan i Mark?", "What did Webixus build for her?", "How did the partnership start?"]}
    />
  );
}
