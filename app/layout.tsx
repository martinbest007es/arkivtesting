import type { Metadata } from "next";
import { IBM_Plex_Mono, IBM_Plex_Sans } from "next/font/google";
import "./globals.css";
import "@rainbow-me/rainbowkit/styles.css";
import { Providers } from "./providers";
import Header from "./components/Header";

const ibmPlexSans = IBM_Plex_Sans({
  variable: "--font-ibm-plex-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-ibm-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Arkiv Online Forum",
  description: "Decentralized online forum built using the Arkiv network.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${ibmPlexMono.variable} ${ibmPlexSans.variable} antialiased`}
    >
      <body>
        <Providers>
          <div className="flex min-h-screen flex-col pt-4 bg-background">
            <Header />

            <main className="flex-1 p-4 max-w-3xl mx-auto w-full">
              {children}
            </main>

            <footer className="footer p-4 bg-base-200 text-base-content">
              <div className="items-center grid-flow-col">
                <p>© 2026 Arkiv Online Forum</p>
              </div>
              <div className="md:place-self-center md:justify-self-end">
                <p>
                  Built with
                  <a href="https://arkiv.network" className="underline ml-1">
                    [ Arkiv ]
                  </a>
                </p>
              </div>
            </footer>
          </div>
        </Providers>
      </body>
    </html>
  );
}
