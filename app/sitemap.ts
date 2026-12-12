import type {MetadataRoute} from "next";
import {siteUrl} from "./data/site-url";
export default function sitemap():MetadataRoute.Sitemap{return ["/","/contacto"].map(path=>({url:siteUrl+path}));}
