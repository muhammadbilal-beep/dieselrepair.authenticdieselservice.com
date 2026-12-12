import localFont from 'next/font/local'
import Script from 'next/script'
import { GoogleTagManager } from '@next/third-parties/google'
import { GTM_ID } from './config'
import { ALIAS_REDIRECT_SCRIPT } from './domains'
import './globals.css'

const barlow = localFont({
  src: [
    { path: './fonts/barlow-400.woff2', weight: '400', style: 'normal' },
    { path: './fonts/barlow-500.woff2', weight: '500', style: 'normal' },
    { path: './fonts/barlow-600.woff2', weight: '600', style: 'normal' },
    { path: './fonts/barlow-700.woff2', weight: '700', style: 'normal' },
  ],
  variable: '--font-barlow',
  display: 'swap',
})

const barlowCondensed = localFont({
  src: [
    { path: './fonts/barlow-condensed-600.woff2', weight: '600', style: 'normal' },
    { path: './fonts/barlow-condensed-700.woff2', weight: '700', style: 'normal' },
    { path: './fonts/barlow-condensed-800.woff2', weight: '800', style: 'normal' },
  ],
  variable: '--font-barlow-condensed',
  display: 'swap',
})

export const metadata = {
  metadataBase: new URL('https://dieselrepair.authenticdieselservice.com'),
  title: "Diesel Repair Pensacola, FL | Diesel Mechanic | Authentic Diesel Services",
  description: "Diesel repair in Pensacola, FL for every diesel engine and truck brand. Engine repair, diagnostics, DPF service and fleet maintenance. Call (850) 972-9646.",
  alternates: { canonical: "https://dieselrepair.authenticdieselservice.com/" },
  openGraph: { title: "Diesel Repair in Pensacola, FL | Authentic Diesel Services", description: "Light, medium and heavy-duty diesel repair in Pensacola. Diagnosed right. Fixed right.", type: 'website', url: "https://dieselrepair.authenticdieselservice.com/" },
  icons: { icon: '/_img/authentic-diesel-logo-64.webp' },
}

export const viewport = {
  themeColor: '#000000',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${barlow.variable} ${barlowCondensed.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: ALIAS_REDIRECT_SCRIPT }} />
      </head>
      <GoogleTagManager gtmId={GTM_ID} />
      <body>
        {children}
        {/* Google Ads call tracking (forwarding number) */}
        <Script id="google-call-tracking">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('config', 'AW-18623881805/UbvXCIH_xModEM3Ex7BF', {
              'phone_conversion_number': '(850) 972-9646'
            });
          `}
        </Script>
      </body>
    </html>
  )
}
