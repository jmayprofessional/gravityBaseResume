"use client";

import { TownHallLandmark } from "./TownHallLandmark";
import { BoozAllenTowerLandmark } from "./BoozAllenTowerLandmark";
import { AiEngineeringLabLandmark } from "./AiEngineeringLabLandmark";
import { TiagCommandCampusLandmark } from "./TiagCommandCampusLandmark";
import { NiwcInnovationPavilionLandmark } from "./NiwcInnovationPavilionLandmark";
import { ShimanoHarborPierLandmark } from "./ShimanoHarborPierLandmark";
import { IndependentAiConservatoryLandmark } from "./IndependentAiConservatoryLandmark";
import { SociologyAmphitheaterLandmark } from "./SociologyAmphitheaterLandmark";
import { CharlestonHockeyArenaLandmark } from "./CharlestonHockeyArenaLandmark";
import { SullivansOutdoorsLandmark } from "./SullivansOutdoorsLandmark";
import { IopFamilyCottageLandmark } from "./IopFamilyCottageLandmark";
import { MarionSquareSoccerLandmark } from "./MarionSquareSoccerLandmark";

export function LandmarksGroup() {
  return (
    <group>
      <TownHallLandmark />
      <BoozAllenTowerLandmark />
      <AiEngineeringLabLandmark />
      <TiagCommandCampusLandmark />
      <NiwcInnovationPavilionLandmark />
      <ShimanoHarborPierLandmark />
      <IndependentAiConservatoryLandmark />
      <SociologyAmphitheaterLandmark />
      <CharlestonHockeyArenaLandmark />
      <SullivansOutdoorsLandmark />
      <IopFamilyCottageLandmark />
      <MarionSquareSoccerLandmark />
    </group>
  );
}

export default LandmarksGroup;
