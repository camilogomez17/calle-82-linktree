const raw=process.env.NEXT_PUBLIC_SITE_URL;
if(!raw){console.error("NEXT_PUBLIC_SITE_URL must be set for production verification");process.exit(1)}
const url=new URL(raw);
if(url.protocol!=="https:"||url.pathname!=="/"||url.search||url.hash||url.username||url.password){console.error("Expected an HTTPS site origin");process.exit(1)}
console.log("Production origin validated");
