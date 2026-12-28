import type { CSSProperties } from "react";
import ben from "./ben.webp";
import dana from "./dana.webp";
import priya from "./priya.webp";
import marco from "./marco.webp";
import office from "./office.webp";
import benPhone from "./phone/ben.webp";
import danaPhone from "./phone/dana.webp";
import priyaPhone from "./phone/priya.webp";
import marcoPhone from "./phone/marco.webp";
import officePhone from "./phone/office.webp";
import benThumb from "./thumb/ben.webp";
import danaThumb from "./thumb/dana.webp";
import priyaThumb from "./thumb/priya.webp";
import marcoThumb from "./thumb/marco.webp";

/** Full size, for wide screens. */
export const photos: Record<string, string> = { ben, dana, priya, marco, office };
/** 640 px tall, for phones and cards. Regenerate with scripts/photos.mjs. */
export const phone: Record<string, string> = {
  ben: benPhone,
  dana: danaPhone,
  priya: priyaPhone,
  marco: marcoPhone,
  office: officePhone,
};
/** 200 px tall, for the 65 px round portraits. */
export const thumbs: Record<string, string> = {
  ben: benThumb,
  dana: danaThumb,
  priya: priyaThumb,
  marco: marcoThumb,
};
/** Hands `.cinema` both sizes. The stylesheet picks one, so a phone never fetches the large file. */
export const scene = (name: string) =>
  ({
    "--scene-wide": `url(${photos[name]})`,
    "--scene-phone": `url(${phone[name]})`,
  }) as CSSProperties;
