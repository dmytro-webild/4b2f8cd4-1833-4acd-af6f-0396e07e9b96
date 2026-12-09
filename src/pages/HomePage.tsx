import HeroDrift from "@/components/sections/hero/HeroDrift";
import StatementStarPassage from "@/components/sections/statement/StatementStarPassage";
import ServicesTiltCards from "@/components/sections/features/ServicesTiltCards";
import ProcessSteps from "@/components/sections/process/ProcessSteps";
import PortfolioReferences from "@/components/sections/portfolio/PortfolioReferences";
import AboutLumen from "@/components/sections/about/AboutLumen";
import FaqPaperAccordion from "@/components/sections/faq/FaqPaperAccordion";
import ContactInlineField from "@/components/sections/contact/ContactInlineField";
import ParticleDriftStage from "@/components/kit/ParticleDriftStage";
import LoaderParticleCount from "@/components/loaders/LoaderParticleCount";

export default function HomePage() {
  return (
    <>
      <ParticleDriftStage variant="drift" />

      <LoaderParticleCount
        brand="LUMEN."
        label="Ötletekből érték – Márkastratégia betöltése"
        introDelay={1.4}
      />

      <div id="home" data-webild-section="HeroDrift" data-webild-section-id="HeroDrift-1" data-section="home">
        <HeroDrift
          title="TÖBB MINT JELENLÉT. VALÓDI MÁRKAÉPÍTÉS."
          description="Segítünk vállalkozásodnak kitűnni a digitális világban. Kreatív tartalmakkal, tudatos stratégiával és modern marketingmegoldásokkal építjük márkád jövőjét."
          tags={[
            "KREATÍV TARTALMAK",
            "TUDATOS STRATÉGIA",
            "MODERN MEGOLDÁSOK",
            "MÁRKAÉPÍTÉS"
          ]}
          primaryButton={{
            text: "KÉRJ AJÁNLATOT",
            href: "#contact"
          }}
          secondaryButton={{
            text: "SZOLGÁLTATÁSOK",
            href: "#services"
          }}
          introDelay={1.4}
        />
      </div>

      <div id="why-us" data-webild-section="StatementStarPassage" data-webild-section-id="StatementStarPassage-1" data-section="why-us">
        <StatementStarPassage
          label="✨ Miért a Lumen?"
          title="Ötletekből érték – tudatos márkastratégia"
        />
      </div>

      <div id="services" data-webild-section="ServicesTiltCards" data-webild-section-id="ServicesTiltCards-1" data-section="services">
        <ServicesTiltCards
          tag="SZOLGÁLTATÁSOK"
          title="Kreativitás, stratégia és egyedi megoldások – egy helyen."
          description="A Lumen komplex kreatív és marketingmegoldásokkal támogatja a vállalkozásokat márkájuk építésében, digitális jelenlétük fejlesztésében és piaci megjelenésük erősítésében."
        />
      </div>

      <div id="process" data-webild-section="ProcessSteps" data-webild-section-id="ProcessSteps-1" data-section="process">
        <ProcessSteps
          tag="FOLYAMAT"
          title="Hogyan dolgozunk?"
          description="A sikeres együttműködés nálunk átgondolt és átlátható folyamatra épül."
        />
      </div>

      <div id="portfolio" data-webild-section="PortfolioReferences" data-webild-section-id="PortfolioReferences-1" data-section="portfolio">
        <PortfolioReferences
          tag="REFERENCIÁINK"
          title="Munkáink, amelyek önmagukért beszélnek"
          description="Minden projekt egy új lehetőség arra, hogy kreatív ötletekből valódi értéket teremtsünk. Ismerd meg eddigi munkáinkat és sikeres együttműködéseinket."
        />
      </div>

      <div id="about" data-webild-section="AboutLumen" data-webild-section-id="AboutLumen-1" data-section="about">
        <AboutLumen
          tag="BEMUTATKOZÁS"
          title="Ismerd meg a Lument!"
        />
      </div>

      <div id="faq" data-webild-section="FaqPaperAccordion" data-webild-section-id="FaqPaperAccordion-1" data-section="faq">
        <FaqPaperAccordion
          tag="GYAKORI KÉRDÉSEK"
          title="Gyakran ismételt kérdések"
        />
      </div>

      <div id="contact" data-webild-section="ContactInlineField" data-webild-section-id="ContactInlineField-1" data-section="contact">
        <ContactInlineField
          tag="KAPCSOLAT"
          title="VAN EGY ÖTLETED? VALÓSÍTSUK MEG EGYÜTT!"
          subtitle="Legyen szó egy új márka elindításáról, meglévő vállalkozásod fejlesztéséről vagy kreatív marketingmegoldásokról, mi készen állunk az együttműködésre. Vedd fel velünk a kapcsolatot, és tegyük meg az első lépést!"
        />
      </div>
    </>
  );
}
