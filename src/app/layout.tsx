import Script from 'next/script';

const beforeInteractiveScriptContent = `
  window.a = "beforeInteractive";
  alert("beforeInteractiveScript");
`;

const afterInteractiveScriptContent = `
  window.a = "afterInteractive";
  alert("afterInteractiveScript");
`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html>
      <head>
        {/* Using native script tag */}
        <script dangerouslySetInnerHTML={{ __html: beforeInteractiveScriptContent }} />

        {/* Using next/script */}
        <Script dangerouslySetInnerHTML={{ __html: beforeInteractiveScriptContent }} strategy="beforeInteractive" />

        {/* Using next/script afterInteractive (works as expected) */}
        {/* <Script dangerouslySetInnerHTML={{ __html: afterInteractiveScriptContent }} strategy="afterInteractive" /> */}
      </head>
      <body>{children}</body>
    </html>
  );
}
