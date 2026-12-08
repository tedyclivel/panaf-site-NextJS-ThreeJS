// Native page scroll is the single source of truth. Distances are viewport heights.
export const scrollPacing={
 openingDesktop:2.4,
 openingMobile:2.1,
 blueprint:8,
 visitDesktop:6,
 visitMobile:4.5,
} as const;
export const scrollVariables={
 '--app-opening-desktop':(scrollPacing.openingDesktop*100)+'svh',
 '--app-opening-mobile':(scrollPacing.openingMobile*100)+'svh',
 '--app-blueprint-travel':(scrollPacing.blueprint*100)+'svh',
 '--app-visit-travel':(scrollPacing.visitDesktop*100)+'svh',
 '--app-visit-mobile':(scrollPacing.visitMobile*100)+'svh',
};
