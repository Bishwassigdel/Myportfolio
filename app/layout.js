import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CustomCursor from "@/components/CustomCursor";
import Particles from "@/components/Particles";

export const metadata = {
  title: "Bishwas Sigdel | MERN Stack Developer",
  description:
    "Full-stack MERN developer building real-time systems, REST APIs, and polished React frontends.",
  openGraph: {
    title: "Bishwas Sigdel | MERN Stack Developer",
    description:
      "Full-stack MERN developer building real-time systems, REST APIs, and polished React frontends.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Fira+Code:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans relative">
        <CustomCursor />
        <Particles />
        <div
          className="orb fixed rounded-full pointer-events-none z-0 animate-float"
          style={{
            width: 600,
            height: 600,
            background: "rgba(124,58,237,0.15)",
            top: -200,
            left: -200,
            filter: "blur(120px)",
          }}
        />
        <div
          className="orb fixed rounded-full pointer-events-none z-0 animate-float"
          style={{
            width: 500,
            height: 500,
            background: "rgba(6,182,212,0.1)",
            bottom: -150,
            right: -150,
            filter: "blur(120px)",
            animationDelay: "-3s",
          }}
        />
        <div
          className="orb fixed rounded-full pointer-events-none z-0 animate-float"
          style={{
            width: 400,
            height: 400,
            background: "rgba(245,158,11,0.08)",
            top: "50%",
            left: "50%",
            filter: "blur(120px)",
            animationDelay: "-6s",
          }}
        />
        <Navbar />
        <main className="relative z-[2]">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
