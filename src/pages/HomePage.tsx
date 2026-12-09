import HeroDrift from "@/components/sections/hero/HeroDrift";
import StatementStarPassage from "@/components/sections/statement/StatementStarPassage";
import ServicesTiltCards from "@/components/sections/features/ServicesTiltCards";
import TeamTintPortraits from "@/components/sections/team/TeamTintPortraits";
import TestimonialPaperCarousel from "@/components/sections/testimonial/TestimonialPaperCarousel";
import FaqPaperAccordion from "@/components/sections/faq/FaqPaperAccordion";
import ContactInlineField from "@/components/sections/contact/ContactInlineField";
import ParticleDriftStage from "@/components/kit/ParticleDriftStage";
import LoaderParticleCount from "@/components/loaders/LoaderParticleCount";

export default function HomePage() {
  return (
    <>
      <ParticleDriftStage
        variant="drift"
      />

      <LoaderParticleCount
        brand="Lumen"
        label="Adatvezérelt stratégiák betöltése"
        introDelay={1.4}
      />

      <div id="home" data-webild-section="HeroDrift" data-webild-section-id="HeroDrift-1" data-section="home">
        <HeroDrift
          title="Adatvezérelt növekedés márkádnak"
          description="Kreatív kampányokkal és pontos adatokkal emeljük magasabb szintre a márkád teljesítményét."
          tags={[
            "Digitális stratégiák",
            "Kreatív kampányok",
            "Mérhető teljesítmény"
          ]}
          primaryButton={{
            text: "Kérj ajánlatot",
            href: "#contact"
          }}
          introDelay={1.4}
        />
      </div>

      <div id="stars" data-webild-section="StatementStarPassage" data-webild-section-id="StatementStarPassage-1" data-section="stars">
        <StatementStarPassage
          label="Adat és kreativitás"
          title="Ahol a kreativitás és a pontos adatok találkoznak"
        />
      </div>

      <div id="services" data-webild-section="ServicesTiltCards" data-webild-section-id="ServicesTiltCards-1" data-section="services">
        <ServicesTiltCards
          tag="Szolgáltatások"
          title="Stratégiától a megvalósításig"
          items={[
            {
              title: "Digitális Stratégia",
              description: "Mérhető és fenntartható növekedési terv a piacmeghatározó pozícióért.",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3NFSNfcKO0viL3qiC1n0Umz7X7k/uploaded-1796847326567-zxfd19dw.png",
              imageAlt: "Digitális Stratégia",
              href: "#contact",
              linkText: "Részletek"
            },
            {
              title: "Social Media",
              description: "Márkaépítés, elköteleződés és folyamatos tartalomgyártás a közösségi felületeken.",
              imageSrc: "https://img.b2bpic.net/free-photo/high-angle-tablet-desk-mock-up_23-2148339337.jpg",
              imageAlt: "High angle tablet on desk mock-up",
              href: "#contact",
              linkText: "Részletek"
            },
            {
              title: "SEO és Adatalapú Elemzés",
              description: "Szerves forgalomnövelés keresőoptimalizálással és adatalapú döntéshozatallal.",
              imageSrc: "https://img.b2bpic.net/free-photo/manager-watches-tablet-with-greenscreen_482257-76577.jpg",
              imageAlt: "Manager watches tablet with greenscreen",
              href: "#contact",
              linkText: "Részletek"
            },
            {
              title: "Kreatív Kampányok",
              description: "Egyedi vizuális megjelenés és konverzióra optimalizált szövegezés.",
              imageSrc: "https://img.b2bpic.net/free-photo/side-view-women-working-together_23-2149546191.jpg",
              imageAlt: "Side view women working together",
              href: "#contact",
              linkText: "Részletek"
            }
          ]}
          linkText="Kapcsolatfelvétel"
        />
      </div>

      <div id="team" data-webild-section="TeamTintPortraits" data-webild-section-id="TeamTintPortraits-1" data-section="team">
        <TeamTintPortraits
          tag="A csapatunk"
          title="Akik a növekedésedért dolgoznak"
          items={[
            {
              name: "Horváth Petra",
              role: "Ügyvezető & Stratéga",
              imageSrc: "https://img.b2bpic.net/free-photo/portrait-asian-girl-drawing-digital-tablet-scatching-doodling-with-graphic-pen-sitting_1258-124869.jpg",
              imageAlt: "Portrait of asian girl drawing on digital tablet scatching and doodling with graphic pen sitting in"
            },
            {
              name: "Tóth Tamás",
              role: "Kreatív igazgató",
              imageSrc: "https://img.b2bpic.net/free-photo/urban-bearded-male-drinks-coffee-using-laptop-room-with-loft-interior_613910-13632.jpg",
              imageAlt: "Urban bearded male drinks coffee and using a laptop in a room with loft interior."
            },
            {
              name: "Németh Péter",
              role: "Performance Menedzser",
              imageSrc: "https://img.b2bpic.net/free-photo/young-dark-haired-man-is-working-with-laptop-office-he-wears-blue-shirt-he-is-smiling-camera_197531-536.jpg",
              imageAlt: "Young dark-haired man is working with a laptop in office. He wears blue shirt. He is smiling to the camera."
            },
            {
              name: "Szabó Zsófia",
              role: "Senior Adatstratéga",
              imageSrc: "https://img.b2bpic.net/free-photo/positive-friendly-business-company-executive-manager-sitting-inside-agency-space-caucasian-young-adult-woman-sitting-office-workspace-while-smiling-heartily-camera_482257-40707.jpg",
              imageAlt: "Positive friendly business company executive manager sitting inside agency space. Caucasian young adult woman sitting in office workspace while smiling heartily at camera."
            },
            {
              name: "Balogh Katalin",
              role: "Content & PR Menedzser",
              imageSrc: "https://img.b2bpic.net/free-photo/serious-woman-with-laptop-working-home-office_329181-20260.jpg",
              imageAlt: "Serious woman with laptop working at home office"
            },
            {
              name: "Papp Ádám",
              role: "SEO & Analytics Szakértő",
              imageSrc: "https://img.b2bpic.net/free-photo/handsome-businesman-summer-city_1157-18985.jpg",
              imageAlt: "Handsome businesman in a summer city"
            }
          ]}
        />
      </div>

      <div id="testimonial" data-webild-section="TestimonialPaperCarousel" data-webild-section-id="TestimonialPaperCarousel-1" data-section="testimonial">
        <TestimonialPaperCarousel
          tag="Vélemények"
          title="Partnereink mondták"
          items={[
            {
              quote: "A Lumen adatvezérelt stratégiájának köszönhetően a kampányaink konverziós aránya felére csökkentette az ügyfélszerzési költséget.",
              name: "Papp Ádám",
              role: "CEO, Divat Trend",
              imageSrc: "https://img.b2bpic.net/free-photo/portrait-man-with-glasses-blue-suit-with-tie-lights-with-blurry-background_181624-17456.jpg",
              imageAlt: "Portrait of a man with glasses in a blue suit with a tie under the lights with a blurry background"
            },
            {
              quote: "Végre egy ügynökség, amelyik pontos mérésekre és valós adatokra épít. A digitális növekedésünk azóta folyamatos és mérhető.",
              name: "Balogh Katalin",
              role: "Marketingvezető, TechHome",
              imageSrc: "https://img.b2bpic.net/free-photo/adorable-pretty-woman-with-dark-hair-white-tshirt-is-sitting-bench-summer-street-city-warm-spring-day_291650-1847.jpg",
              imageAlt: "Adorable pretty woman with dark hair in white tshirt is sitting on the bench on summer street in the city in warm spring day"
            },
            {
              quote: "A kreatív kampányaik teljesen megújították a márkánk megjelenését, a megtérülés pedig messze felülmúlta a várakozásainkat.",
              name: "Németh Péter",
              role: "Tulajdonos, GasztroPont",
              imageSrc: "https://img.b2bpic.net/free-photo/manager-talking-phone-gesturing-while-keeping-his-feet-table-blue-light_482257-32833.jpg",
              imageAlt: "Manager talking on the phone and gesturing while keeping his feet on the table. Blue light"
            },
            {
              quote: "Átlátható kommunikáció és precíz kivitelezés jellemezte a közös munkát. Az eredmények már az első hónapban látszódtak.",
              name: "Szabó Zsófia",
              role: "Alapító, EcoLife",
              imageSrc: "https://img.b2bpic.net/free-photo/successful-businesswoman-looking-away_23-2148452688.jpg",
              imageAlt: "Successful businesswoman looking away"
            }
          ]}
        />
      </div>

      <div id="faq" data-webild-section="FaqPaperAccordion" data-webild-section-id="FaqPaperAccordion-1" data-section="faq">
        <FaqPaperAccordion
          title="Mielőtt elindulunk"
          items={[
            {
              title: "Hogyan kezdődik a közös munka?",
              description: "Egy részletes helyzetfelméréssel és célkitűzéssel indítunk, majd elkészítjük a személyre szabott stratégiát."
            },
            {
              title: "Mennyi idő alatt indul el egy kampány?",
              description: "A stratégia jóváhagyása és a kreatív anyagok elkészítése után átlagosan 2-4 héten belül elindulnak a hirdetések."
            },
            {
              title: "Hogyan látom a kampányok teljesítményét?",
              description: "Havi rendszerességű, érthető riportokban mutatjuk be a pontos KPI-okat és a hirdetések megtérülését."
            },
            {
              title: "Milyen büdzsével érdemes elindulni?",
              description: "Minden márkához egyedi keretet javaslunk az üzleti célok és az iparági piaci verseny alapján."
            },
            {
              title: "Szükséges hosszú távú szerződést kötni?",
              description: "Rugalmas feltételekkel dolgozunk, így a közös munkát a kampányok eredményei és a vállalt célok alapján folytatjuk."
            }
          ]}
        />
      </div>

      <div id="contact" data-webild-section="ContactInlineField" data-webild-section-id="ContactInlineField-1" data-section="contact">
        <ContactInlineField
          title="Írj nekünk!"
          namePlaceholder="Teljes név"
          emailPlaceholder="Céges email"
          buttonText="Írj nekünk"
          successText="Köszönjük! Hamarosan felvesszük veled a kapcsolatot."
          errorText="Kérjük, adj meg egy érvényes email címet."
          sendingText="Küldés..."
          sendErrorText="Hiba történt, kérjük próbáld újra."
        />
      </div>
    </>
  );
}
