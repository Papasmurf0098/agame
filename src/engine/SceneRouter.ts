export const SceneKeys = {
  Boot: 'BootScene',
  Title: 'TitleScene',
  World: 'WorldScene',
  Battle: 'BattleScene'
} as const;

export type SceneKey = (typeof SceneKeys)[keyof typeof SceneKeys];
