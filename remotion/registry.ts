/**
 * Template registry — the single list of templates, shared by the render server (Root.tsx)
 * and by the admin/team apps for live preview with @remotion/player.
 * Key = media.templates.composition_id.
 */
import type React from 'react';
import './shared/fonts';
import { S1_JustJoined, S1_FRAMES } from './templates/S1_JustJoined';
import { S2_CityEscape, S2_FRAMES } from './templates/S2_CityEscape';
import { S6_ThisOrThat, S6_FRAMES } from './templates/S6_ThisOrThat';
import { S4_InsideTheStay, S4_FRAMES } from './templates/S4_InsideTheStay';
import { S3_FindYourStayIn, S3_FRAMES } from './templates/S3_FindYourStayIn';
import { S7_StayCard } from './templates/S7_StayCard';
import { S1_NewListing } from './templates/S1_NewListing';
import { S6_ThisOrThatPoll } from './templates/S6_ThisOrThatPoll';
import { P3_ThisMonth, P3_SLIDES_DEFAULT } from './templates/P3_ThisMonth';
import { P1_StaySpotlight, P1_SLIDES } from './templates/P1_StaySpotlight';
import { P2_StaysMap } from './templates/P2_StaysMap';
export { setAssetBase } from './shared/assets';
export type { StudioProps } from './shared/types';

export type TemplateDef = {
  component: React.FC<any>;
  kind: 'video' | 'image';
  width: number;
  height: number;
  fps: number;
  durationInFrames: number; // 1 for images
  /** carousels: number of slides; pass `slide` (1-based) in inputProps */
  slides?: number;
};

export const TEMPLATES: Record<string, TemplateDef> = {
  S1_JustJoined: { component: S1_JustJoined as React.FC<any>, kind: 'video', width: 1080, height: 1920, fps: 30, durationInFrames: S1_FRAMES },
  S4_InsideTheStay: { component: S4_InsideTheStay as React.FC<any>, kind: 'video', width: 1080, height: 1920, fps: 30, durationInFrames: S4_FRAMES },
  S6_ThisOrThat: { component: S6_ThisOrThat as React.FC<any>, kind: 'video', width: 1080, height: 1920, fps: 30, durationInFrames: S6_FRAMES },
  S2_CityEscape: { component: S2_CityEscape as React.FC<any>, kind: 'video', width: 1080, height: 1920, fps: 30, durationInFrames: S2_FRAMES },
  S3_FindYourStayIn: { component: S3_FindYourStayIn as React.FC<any>, kind: 'video', width: 1080, height: 1920, fps: 30, durationInFrames: S3_FRAMES },
  P2_StaysMap: { component: P2_StaysMap as React.FC<any>, kind: 'image', width: 1080, height: 1350, fps: 30, durationInFrames: 1 },
  P1_StaySpotlight: { component: P1_StaySpotlight as React.FC<any>, kind: 'image', width: 1080, height: 1350, fps: 30, durationInFrames: 1, slides: P1_SLIDES },
  S1_NewListing: { component: S1_NewListing as React.FC<any>, kind: 'image', width: 1080, height: 1920, fps: 30, durationInFrames: 1 },
  S1_NewListing_Post: { component: S1_NewListing as React.FC<any>, kind: 'image', width: 1080, height: 1350, fps: 30, durationInFrames: 1 },
  S6_ThisOrThatPoll: { component: S6_ThisOrThatPoll as React.FC<any>, kind: 'image', width: 1080, height: 1920, fps: 30, durationInFrames: 1 },
  P3_ThisMonth: { component: P3_ThisMonth as React.FC<any>, kind: 'image', width: 1080, height: 1350, fps: 30, durationInFrames: 1, slides: P3_SLIDES_DEFAULT },
  S7_StayCard: { component: S7_StayCard as React.FC<any>, kind: 'image', width: 1080, height: 1920, fps: 30, durationInFrames: 1 },
};

/** CDN base for assets when previewing outside the render server */
export const ASSET_CDN = 'https://cdn.jsdelivr.net/gh/homestacars2025/homesta-studio@main/public';
