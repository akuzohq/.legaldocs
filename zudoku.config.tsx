import type { ZudokuConfig } from "zudoku";

const config: ZudokuConfig = {
  site: {
    logo: {
      src: { light: "/logo.svg", dark: "/logo.svg" },
      alt: "Akuzo Legal",
      width: "30px",
    },
  },
  navigation: [
    {
      type: "category",
      label: "Legal",
      items: [
        "/introduction",
        {
          type: "category",
          label: "Master Subscription Agreement",
          items: [
            "/msa/current"
          ],
        },
        {
          type: "category",
          label: "Terms of Service",
          items: [
            "/tos/overall",
            "/sla",
            "/aup",
            {
              type: "category",
              label: "Service Terms",
              items: [
                "/services/application",
              ],
            },
          ],
        },
        {
          type: "category",
          label: "Data Processing Agreement",
          items: [
            "/dpa/current",
            "/dpa/subprocessors",
          ],
        },
      ],
    },
    {
      type: "category",
      label: "Privacy",
      items: [
        "/privacy/privacy-policy",
        "/privacy/cookie-policy",
      ],
    },
  ],
  redirects: [{ from: "/", to: "/introduction" }],
  metadata : {
    favicon: "/logo.svg",
    publisher: "Akuzo",
    creator: "Akuzo",
    referrer: "no-referrer",
    keywords: ["Legal terms", "Master Subscription Agreement", "Terms of Service", "Data Processing Agreement", "Privacy Policy", "Cookie Policy"],
  }
};

export default config;
