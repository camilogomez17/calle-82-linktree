export const business = {
  name: "Your Business",
  description: "Describe your business here.",
  locale: "en",
  phone: "",
  accent: "#24536b",
  social: [] as {label:string;href:string}[],
  policies: [] as {title:string;body:string}[],
  photos: [] as {src:string;alt:string;title:string}[],
  faq: [] as {question:string;answer:string}[],
  address: "",
  services: [{title:"Service name",description:"Describe your service."}],
};
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/+$/, "");
