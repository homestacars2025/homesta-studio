import React from 'react';
import { Composition, Still } from 'remotion';
import './shared/fonts';
import type { StudioProps } from './shared/types';
import { S3_FindYourStayIn, S3_FRAMES } from './templates/S3_FindYourStayIn';
import { S7_StayCard } from './templates/S7_StayCard';
import { S1_NewListing } from './templates/S1_NewListing';
import { S6_ThisOrThatPoll } from './templates/S6_ThisOrThatPoll';
import { P3_ThisMonth, P3_SLIDES_DEFAULT } from './templates/P3_ThisMonth';
import sampleP3 from '../test/sample-p3.json';
import { S2_CityEscape, S2_FRAMES } from './templates/S2_CityEscape';
import sampleS2 from '../test/sample-s2.json';
import { P1_StaySpotlight, P1_SLIDES } from './templates/P1_StaySpotlight';
import sampleP1 from '../test/sample-p1.json';
import { S1_JustJoined, S1_FRAMES } from './templates/S1_JustJoined';
import sampleS1 from '../test/sample-s1.json';
import { S6_ThisOrThat, S6_FRAMES } from './templates/S6_ThisOrThat';
import sampleS6 from '../test/sample-s6.json';
import { S4_InsideTheStay, S4_FRAMES } from './templates/S4_InsideTheStay';
import sampleS4 from '../test/sample-s4.json';
import { P2_StaysMap } from './templates/P2_StaysMap';
import sample from '../test/sample-s3.json';
import { AppTeaser, TEASER_FRAMES } from './oneoffs/AppTeaser';
import { AppPoster } from './oneoffs/AppPoster';
import { AppAd } from './oneoffs/AppAd';

/**
 * Every template = one composition. The id must equal media.templates.composition_id with '_' replaced by '-'.
 * Video templates use <Composition>, image templates (posters) use <Still> or a
 * one-frame Composition per slide.
 */
export const Root: React.FC = () => (
  <>
    {Array.from({ length: P3_SLIDES_DEFAULT }, (_, i) => (
      <Still key={`p3-${i}`} id={`P3-ThisMonth-S${i + 1}`} component={P3_ThisMonth as React.FC<any>} width={1080} height={1350}
        defaultProps={{ ...(sampleP3 as unknown as StudioProps), slide: i + 1 }} />
    ))}
    <Still id="S6-ThisOrThatPoll" component={S6_ThisOrThatPoll as React.FC<any>} width={1080} height={1920} defaultProps={sampleS2 as unknown as StudioProps} />
    <Still id="S1-NewListing" component={S1_NewListing as React.FC<any>} width={1080} height={1920} defaultProps={sampleS2 as unknown as StudioProps} />
    <Still id="S1-NewListing-Post" component={S1_NewListing as React.FC<any>} width={1080} height={1350} defaultProps={sampleS2 as unknown as StudioProps} />
    <Still id="X-AppAd" component={AppAd as React.FC<any>} width={1080} height={1350} defaultProps={sampleS2 as unknown as StudioProps} />
    <Still id="X-AppAd-Story" component={AppAd as React.FC<any>} width={1080} height={1920} defaultProps={sampleS2 as unknown as StudioProps} />
    <Still id="X-AppPoster" component={AppPoster as React.FC<any>} width={1080} height={1350} defaultProps={sampleS2 as unknown as StudioProps} />
    <Composition id="X-AppTeaser" component={AppTeaser as React.FC<any>} durationInFrames={TEASER_FRAMES} fps={30} width={1080} height={1920} defaultProps={sampleS2 as unknown as StudioProps} />
    <Composition
      id="S3-FindYourStayIn"
      component={S3_FindYourStayIn as React.FC<any>}
      durationInFrames={S3_FRAMES}
      fps={30}
      width={1080}
      height={1920}
      defaultProps={sample as unknown as StudioProps}
    />
    <Composition
      id="S1-JustJoined"
      component={S1_JustJoined as React.FC<any>}
      durationInFrames={S1_FRAMES}
      fps={30}
      width={1080}
      height={1920}
      defaultProps={sampleS1 as unknown as StudioProps}
    />
    <Composition
      id="S4-InsideTheStay"
      component={S4_InsideTheStay as React.FC<any>}
      durationInFrames={S4_FRAMES}
      fps={30}
      width={1080}
      height={1920}
      defaultProps={sampleS4 as unknown as StudioProps}
    />
    <Composition
      id="S6-ThisOrThat"
      component={S6_ThisOrThat as React.FC<any>}
      durationInFrames={S6_FRAMES}
      fps={30}
      width={1080}
      height={1920}
      defaultProps={sampleS6 as unknown as StudioProps}
    />
    <Composition
      id="S2-CityEscape"
      component={S2_CityEscape as React.FC<any>}
      durationInFrames={S2_FRAMES}
      fps={30}
      width={1080}
      height={1920}
      defaultProps={sampleS2 as unknown as StudioProps}
    />
    <Still
      id="S7-StayCard"
      component={S7_StayCard as React.FC<any>}
      width={1080}
      height={1920}
      defaultProps={sample as unknown as StudioProps}
    />
    <Still
      id="P2-StaysMap"
      component={P2_StaysMap as React.FC<any>}
      width={1080}
      height={1350}
      defaultProps={sampleS2 as unknown as StudioProps}
    />
    {Array.from({ length: P1_SLIDES }, (_, i) => (
      <Still
        key={i}
        id={`P1-StaySpotlight-S${i + 1}`}
        component={P1_StaySpotlight as React.FC<any>}
        width={1080}
        height={1350}
        defaultProps={{ ...(sampleP1 as unknown as StudioProps), slide: i + 1 }}
      />
    ))}
  </>
);
