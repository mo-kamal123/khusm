"use client";

import TextReveal from "./TextReveal";

export default function CharacterReveal(props) {
  return <TextReveal stagger={0.025} {...props} split="chars" />;
}
