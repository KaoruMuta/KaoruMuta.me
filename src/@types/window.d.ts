interface Window {
  adsbygoogle?: { [key: string]: unknown }[];
  gtag: Gtag.Gtag;
  twttr?: { widgets?: { load: (element: HTMLElement) => void } };
}
