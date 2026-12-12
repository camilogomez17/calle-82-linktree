"use client";
import dynamic from "next/dynamic";
import {places} from "../data/map-places";
const Map=dynamic(()=>import("./BusinessMap"),{ssr:false});
export default function StarterMap(){return places.length?<section aria-label="Location"><h2>Location</h2><Map places={places} english/></section>:null}
