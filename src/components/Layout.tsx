import { Outlet } from "react-router-dom";
import NavbarDrift from "@/components/navbars/NavbarDrift";
import FooterDrift from "@/components/sections/footer/FooterDrift";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="default" data-card="filled" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarDrift
          brand="Lumen"
          navItems={[
            {
              name: "Főoldal",
              href: "#home"
            },
            {
              name: "Rólunk",
              href: "#stars"
            },
            {
              name: "Szolgáltatások",
              href: "#services"
            },
            {
              name: "Csapat",
              href: "#team"
            }
          ]}
          primaryButton={{
            text: "Kapcsolat",
            href: "#contact"
          }}
        />
      </header>
      <main className="flex-grow" data-button="default" data-card="filled" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterDrift
          brand="Lumen Marketing"
          note="Adatvezérelt digitális növekedés és stratégiai kampányok márkád szintlépéséhez."
          columns={[
            {
              title: "Navigáció",
              links: [
                {
                  text: "Rólunk",
                  href: "#stars"
                },
                {
                  text: "Szolgáltatások",
                  href: "#services"
                },
                {
                  text: "Csapatunk",
                  href: "#team"
                },
                {
                  text: "GYIK",
                  href: "#faq"
                }
              ]
            },
            {
              title: "Kapcsolat",
              links: [
                {
                  text: "hello@lumenbrand.net",
                  href: "mailto:hello@lumenbrand.net"
                },
                {
                  text: "1054 Budapest, Bajcsy-Zsilinszky út 12.",
                  href: "#contact"
                }
              ]
            },
            {
              title: "Kövess minket",
              links: [
                {
                  text: "LinkedIn",
                  href: "#"
                },
                {
                  text: "Instagram",
                  href: "#"
                },
                {
                  text: "Facebook",
                  href: "#"
                }
              ]
            }
          ]}
          copyright="© 2026 Lumen Marketing. Minden jog fenntartva."
        />
      </footer>
    </div>
  );
}
