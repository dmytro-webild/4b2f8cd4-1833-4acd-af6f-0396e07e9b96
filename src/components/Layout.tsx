import { Outlet } from "react-router-dom";
import NavbarDrift from "@/components/navbars/NavbarDrift";
import FooterDrift from "@/components/sections/footer/FooterDrift";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="default" data-card="filled" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarDrift
          brand="LUMEN."
          navItems={[
            { name: "Kezdőlap", href: "#home" },
            { name: "Miért a Lumen?", href: "#why-us" },
            { name: "Szolgáltatások", href: "#services" },
            { name: "Folyamat", href: "#process" },
            { name: "Referenciáink", href: "#portfolio" },
            { name: "Bemutatkozás", href: "#about" },
            { name: "GYIK", href: "#faq" },
          ]}
          primaryButton={{
            text: "Kérj ajánlatot",
            href: "#contact"
          }}
        />
      </header>
      <main className="flex-grow" data-button="default" data-card="filled" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterDrift
          brand="LUMEN."
          note="Stratégia, kreativitás és digitális megoldások egy helyen. Segítünk, hogy vállalkozásod kitűnjön, fejlődjön és maradandó benyomást keltsen. — Ötletekből érték."
          columns={[
            {
              title: "Navigáció",
              links: [
                { text: "Kezdőlap", href: "#home" },
                { text: "Miért a Lumen?", href: "#why-us" },
                { text: "Szolgáltatások", href: "#services" },
                { text: "Folyamat", href: "#process" },
                { text: "Referenciáink", href: "#portfolio" },
                { text: "Bemutatkozás", href: "#about" },
                { text: "GYIK", href: "#faq" },
              ]
            },
            {
              title: "Kapcsolat",
              links: [
                { text: "+36 70 599 5864", href: "tel:+36705995864" },
                { text: "lumen.agency@outlook.hu", href: "mailto:lumen.agency@outlook.hu" },
                { text: "www.lumenbrand.net", href: "https://www.lumenbrand.net" },
              ]
            },
            {
              title: "Szolgáltatások",
              links: [
                { text: "Videó- és fotógyártás", href: "#services" },
                { text: "Közösségimédia-menedzsment", href: "#services" },
                { text: "Arculat- és márkaépítés", href: "#services" },
                { text: "Online hirdetések", href: "#services" },
                { text: "Employer Branding", href: "#services" },
              ]
            }
          ]}
          copyright="© 2026 Lumen Agency. Minden jog fenntartva."
        />
      </footer>
    </div>
  );
}
