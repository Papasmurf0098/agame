import Phaser from 'phaser';
import { BattleScene, BootScene, TitleScene, WorldScene } from './scenes';

export function createGame(): Phaser.Game {
  return new Phaser.Game({
    type: Phaser.AUTO,
    parent: 'app',
    width: 480,
    height: 270,
    backgroundColor: '#1a1f2b',
    pixelArt: true,
    scene: [BootScene, TitleScene, WorldScene, BattleScene]
  });
}
