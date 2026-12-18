import { Player } from "../Player";
import { MechanicName } from "@nsdefs";
import { AugmentationName } from "@enums";
import { Augmentations } from "../Augmentation/Augmentations";
import { MechanicNameEnum } from "./Enums";
import { validBitNodes } from "../BitNode/Constants";

export function calcLockedMechanics(): MechanicName[] {
  // The mechanics will be locked in this order: Corp, Stanek, IPvGO, Grafting, Hacknet Servers, Sleeves, Gang, Darknet.
  // Bladeburners will always be locked.
  const playerProgress = calculatePlayerProgression();
  const mechanicsInOrder: MechanicName[] = [
    MechanicNameEnum.Corp,
    MechanicNameEnum.Stanek,
    MechanicNameEnum.IPvGO,
    MechanicNameEnum.Grafting,
    MechanicNameEnum.Hashnet,
    MechanicNameEnum.Sleeves,
    MechanicNameEnum.Gang,
    MechanicNameEnum.Darknet,
  ];
  // Make the pie
  const mechanicsToLock = Math.min(Math.max(Math.floor(playerProgress / 10) - 1, 0), mechanicsInOrder.length);
  const lockedMechanics = mechanicsInOrder.slice(0, mechanicsToLock); // Slice the pie

  lockedMechanics.push(MechanicNameEnum.Bladeburner);
  return lockedMechanics;
}

/**
 * Returns true if the mechanic is locked, false otherwise
 */
export function isMechanicLocked(mechanic: MechanicName): boolean {
  return calcLockedMechanics().includes(mechanic);
}

export function canAccessBN17(): boolean {
  return validBitNodes.filter((sf) => sf !== 17).every((sf) => Player.sourceFileLvl(sf) >= 1);
}

/**
 * Returns true if the conditions are met:
 * - Player is in BN17
 * - The correspondant mechanic is locked
 *
 * false otherwise
 */
export function shouldRenderBN17Glitch(mechanic: MechanicName): boolean {
  if (Player.bitNodeN !== 17) return false;
  return isMechanicLocked(mechanic);
}

/**
 * Calculate player progression from hacking exp and different installed augmentations.
 * 100% means at least 90% augs installed and at least 3000 hack exp.
 * Progression is capped at 80 until TRP is installed and hacking experience reaches 2000.
 */
export function calculatePlayerProgression(): number {
  const hackingExpProgress = Math.min(Math.max(Player.exp.hacking / 3000, 0), 1); // Prevent hack exp from being negative
  const augmentationCount = new Set(Player.augmentations.map((aug) => aug.name)).size; // for NFG/ToA
  const augmentationProgress = augmentationCount / (Object.keys(Augmentations).length * 0.9);

  let progression = Math.round(hackingExpProgress * augmentationProgress * 100);

  const hasTRP = Player.hasAugmentation(AugmentationName.TheRedPill, true);
  if (!hasTRP || Player.exp.hacking < 2000) {
    progression = Math.min(progression, 80); // Cap at 80
  }
  if (progression < 0) throw new Error("Somehow got negative progression!");
  return Math.min(progression, 100); // Keep number between 1-100
}
