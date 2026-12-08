// Native page scroll remains the single source of truth. Travel is measured in viewport heights;
// the pinned stage itself is added separately by CSS.
export const scrollPacing={
 openingDesktop:3.4,
 openingMobile:2.9,
 blueprint:11,
 preludeDesktop:5.2,
 preludeMobile:4.4,
 revealDesktop:3.8,
 revealMobile:2.7,
 outroDesktop:1.6,
 outroMobile:1.2,
 visitDesktop:32,
 visitMobile:24,
} as const;
export const scrollVariables={
 '--app-opening-desktop':(scrollPacing.openingDesktop*100)+'svh',
 '--app-opening-mobile':(scrollPacing.openingMobile*100)+'svh',
 '--app-blueprint-travel':(scrollPacing.blueprint*100)+'svh',
 '--app-prelude-desktop':(scrollPacing.preludeDesktop*100)+'svh',
 '--app-prelude-mobile':(scrollPacing.preludeMobile*100)+'svh',
 '--app-reveal-desktop':(scrollPacing.revealDesktop*100)+'svh',
 '--app-reveal-mobile':(scrollPacing.revealMobile*100)+'svh',
 '--app-outro-desktop':(scrollPacing.outroDesktop*100)+'svh',
 '--app-outro-mobile':(scrollPacing.outroMobile*100)+'svh',
 '--app-visit-travel':(scrollPacing.visitDesktop*100)+'svh',
 '--app-visit-mobile':(scrollPacing.visitMobile*100)+'svh',
};
