import { iconLibrary as onceIcons } from "@once-ui-system/core";
import type { IconLibrary } from "@once-ui-system/core";

export type { IconName } from "@once-ui-system/core";

import {
  LuAlignCenterHorizontal,
  LuAlignCenterVertical,
  LuAlignEndHorizontal,
  LuAlignEndVertical,
  LuAlignHorizontalDistributeCenter,
  LuAlignStartHorizontal,
  LuAlignStartVertical,
  LuAlignVerticalDistributeCenter,
  LuArrowUpLeft,
  LuArrowUpRight,
  LuBringToFront,
  LuCircle,
  LuCornerUpLeft,
  LuCornerUpRight,
  LuFrame,
  LuGroup,
  LuHand,
  LuKeyboard,
  LuMousePointer2,
  LuMoveUpRight,
  LuNavigation2,
  LuPenTool,
  LuSendToBack,
  LuShapes,
  LuSlash,
  LuSquare,
  LuUndo2,
  LuUngroup,
} from "react-icons/lu";

import { FaDiscord, FaGithub, FaGoogle, FaLinkedin, FaThreads, FaXTwitter } from "react-icons/fa6";

/**
 * Icons the app registers on top of the built-in set. In 2.0 `IconName` is a
 * real union, so every custom name is declared here first: a name missing
 * from this augmentation is a type error at the call site, not a blank icon
 * at runtime. Add the name here and the component below, in that order.
 */
declare module "@once-ui-system/core" {
  interface IconLibraryOverrides {
    github: true;
    google: true;
    linkedin: true;
    discord: true;
    threads: true;
    x: true;
    email: true;
    pages: true;
    style: true;
    shop: true;
    apps: true;
    bag: true;
    delivery: true;
    quality: true;
    changelog: true;
    roadmap: true;
    unlock: true;
    card: true;
    devices: true;
    mic: true;
    // Canvas surface
    pointer: true;
    hand: true;
    frame: true;
    square: true;
    circle: true;
    type: true;
    layers: true;
    alignLeft: true;
    alignHCenter: true;
    alignRight: true;
    alignTop: true;
    alignVCenter: true;
    alignBottom: true;
    distributeH: true;
    distributeV: true;
    group: true;
    ungroup: true;
    bringFront: true;
    sendBack: true;
    line: true;
    arrowLine: true;
    keyboard: true;
    shapes: true;
    star: true;
    penTool: true;
    // Fleet surface: the drive view's maneuvers
    navigation: true;
    turnLeft: true;
    turnRight: true;
    slightLeft: true;
    slightRight: true;
    uTurn: true;
  }
}

export const iconLibrary: Partial<IconLibrary> = {
  github: FaGithub,
  google: FaGoogle,
  linkedin: FaLinkedin,
  discord: FaDiscord,
  threads: FaThreads,
  x: FaXTwitter,
  email: onceIcons.mail,
  pages: onceIcons.document,
  style: onceIcons.brush,
  shop: onceIcons.cart,
  apps: onceIcons.grid,
  // Storefront surface
  bag: onceIcons.shoppingBag,
  delivery: onceIcons.truck,
  quality: onceIcons.security,
  // Docs surface
  changelog: onceIcons.time,
  roadmap: onceIcons.map,
  // Editor surface
  unlock: onceIcons.lockOpen,
  // Landing surface
  card: onceIcons.payment,
  devices: onceIcons.mobile,
  // Chat surface
  mic: onceIcons.microphone,
  // Canvas surface
  pointer: LuMousePointer2,
  hand: LuHand,
  frame: LuFrame,
  square: LuSquare,
  circle: LuCircle,
  type: onceIcons.text,
  alignLeft: LuAlignStartVertical,
  alignHCenter: LuAlignCenterVertical,
  alignRight: LuAlignEndVertical,
  alignTop: LuAlignStartHorizontal,
  alignVCenter: LuAlignCenterHorizontal,
  alignBottom: LuAlignEndHorizontal,
  distributeH: LuAlignHorizontalDistributeCenter,
  distributeV: LuAlignVerticalDistributeCenter,
  group: LuGroup,
  ungroup: LuUngroup,
  bringFront: LuBringToFront,
  sendBack: LuSendToBack,
  line: LuSlash,
  arrowLine: LuMoveUpRight,
  keyboard: LuKeyboard,
  shapes: LuShapes,
  penTool: LuPenTool,
  // Fleet surface
  navigation: LuNavigation2,
  turnLeft: LuCornerUpLeft,
  turnRight: LuCornerUpRight,
  slightLeft: LuArrowUpLeft,
  slightRight: LuArrowUpRight,
  uTurn: LuUndo2,
};
