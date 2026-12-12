// Layout for the /thank-you route only. It sits inside app/layout.js, which
// already adds <html>, <body>, the fonts, the global styles and Google Tag Manager.

import Script from 'next/script'

export const metadata = {
  title: "Thank You | Authentic Diesel Services",
  description: "Thanks for contacting Authentic Diesel Services in Pensacola, FL.",
  alternates: { canonical: "https://dieselrepair.authenticdieselservice.com/thank-you/" },
  openGraph: { title: "Thank You | Authentic Diesel Services", description: "We got your request.", type: 'website', url: "https://dieselrepair.authenticdieselservice.com/thank-you/" },
  robots: { index: false, follow: false },
}

export default function ThankYouLayout({ children }) {
  return (
    <>
      {children}
      {/* Google Ads lead conversion. Keep it on this route only: it counts a lead on every page it loads on. */}
      <Script id="google-lead-conversion">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('event', 'conversion', {
            'send_to': 'AW-18623881805/xpX2CIvHzModEM3Ex7BF',
            'value': 1.0,
            'currency': 'USD'
          });
        `}
      </Script>
    </>
  )
}
