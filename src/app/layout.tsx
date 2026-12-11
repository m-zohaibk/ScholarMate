import type {Metadata, Viewport} from 'next';
import { Manrope, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import { ConditionalFirebase } from "@/components/ConditionalFirebase";

/**
 * Speed: fonts are self-hosted through next/font instead of a render
 * blocking Google Fonts stylesheet. The variable font files are subset,
 * preloaded, and served from the same origin with swap display, so text
 * paints immediately and there are no extra DNS or TLS round trips to
 * fonts.googleapis.com and fonts.gstatic.com.
 */
const manrope = Manrope({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-manrope',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-jakarta',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://smartstudy.cv'),
  title: 'ScholarMate | Smart Academic Assistant',
  description: 'Upload your course material and get structured notes, quizzes that mark typed answers on meaning, a weak areas list from your attempts, and a study plan worked backwards from your exam dates.',
  alternates: { canonical: '/' },
  openGraph: {
    title: 'ScholarMate | Smart Academic Assistant',
    description: 'Notes and quizzes from the material you already study from, with weak areas tracked from your own attempts.',
    url: 'https://smartstudy.cv',
    siteName: 'ScholarMate',
    type: 'website',
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f2f6fa' },
    { media: '(prefers-color-scheme: dark)', color: '#060b18' },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Apply the saved theme (or the device's own setting on a first
            visit) before anything paints, so there is no flash of the
            wrong theme. */}
        <script
          dangerouslySetInnerHTML={{
            __html: "(function(){try{var t=window.localStorage.getItem('scholarmate.theme');if(t==='dark'||(!t&&window.matchMedia('(prefers-color-scheme: dark)').matches)){document.documentElement.classList.add('dark');}}catch(e){}})();",
          }}
        />
      </head>
      <body className={`${manrope.variable} ${jakarta.variable} font-body antialiased bg-background`}>
        <ConditionalFirebase>
          {children}
        </ConditionalFirebase>
      </body>
    </html>
  );
}
