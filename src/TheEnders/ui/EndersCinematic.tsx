import React from "react";
import { CinematicText, CinematicTextLine } from "../../ui/React/CinematicText";
import { CityName, LocationName } from "../../Enums";
import { Page, Router } from "../../ui/Router";
import { Locations } from "../../Locations/Locations";
import { CorruptibleText } from "../../ui/React/CorruptibleText";

function corruptibleLine(text: string): CinematicTextLine {
  return {
    text,
    renderText: (visibleText) => (
      <>
        <CorruptibleText content={visibleText} spoiler={false} />
        {visibleText.length === text.length && "."}
      </>
    ),
  };
}

export function EndersCinematic(): React.ReactElement {
  return (
    <CinematicText
      lines={[
        `You are standing in the middle of ${CityName.Ishima}. You hear a very loud noise.`,
        "You look up, and see the sky burning. On top of you, a gigantic ship is descending to the ground.",
        "------",
        "You run.",
        "------",
        "They came from the sky.",
        "\n",
        "Screens stop working. You run, you run for your life.",
        "------",
        "You wake up. The space around you looks familiar to your room, only that you can tell it is not real.",
        "You are back. You are back in a BitNode, only this time you don't know how. You don't know where.",
        "And you hear a whispering voice, repeating the same over and over again:",
        "------",
        corruptibleLine("Find them"),
        "------",
        corruptibleLine("Fight them"),
        "------",
        corruptibleLine("Free them"),
      ]}
      onDone={() => {
        Router.toPage(Page.Location, { location: Locations[LocationName.IshimaGlitch] });
      }}
    />
  );
}
