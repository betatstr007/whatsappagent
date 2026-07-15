import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "ViralSpike — Pakistan's #1 WhatsApp Business API Platform",
    template: "%s | ViralSpike",
  },
  description:
    "Grow your Punjab business with WhatsApp automation. Bulk campaigns, AI chatbots, team inbox, and analytics — all in PKR with local support.",
  keywords: [
    "WhatsApp Business API Pakistan",
    "WhatsApp automation Lahore",
    "WhatsApp marketing Punjab",
    "WhatsApp chatbot Pakistan",
    "ViralSpike",
    "WhatsApp bulk messages Pakistan",
  ],
  authors: [{ name: "ViralSpike Labs Pvt. Ltd." }],
  openGraph: {
    title: "ViralSpike — Pakistan's #1 WhatsApp Business API Platform",
    description: "Automate your WhatsApp marketing with ViralSpike. Serving 50+ Punjab cities.",
    url: "https://viralspike.com.pk",
    siteName: "ViralSpike",
    locale: "en_PK",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "ViralSpike Pakistan",
    description: "WhatsApp automation for Pakistani businesses",
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800;900&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;1,9..40,400&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-[#0B0F17] text-white antialiased">{children}</body>
    </html>
  );
}
