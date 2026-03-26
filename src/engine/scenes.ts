import Phaser from 'phaser';
import { SceneKeys } from './SceneRouter';
import { SaveManager } from '../save/SaveManager';

export class BootScene extends Phaser.Scene {
  public constructor() {
    super(SceneKeys.Boot);
  }

  public create(): void {
    this.scene.start(SceneKeys.Title);
  }
}

export class TitleScene extends Phaser.Scene {
  private readonly saveManager = new SaveManager();

  public constructor() {
    super(SceneKeys.Title);
  }

  public create(): void {
    const title = this.add.text(24, 24, 'POKEMON BORICUA', { color: '#ffffff' });
    title.setFontSize(24);

    this.add.text(24, 72, '[N] New Game', { color: '#a0ffa0' });
    this.add.text(24, 96, '[C] Continue', { color: '#a0d0ff' });

    this.input.keyboard?.on('keydown-N', () => {
      this.scene.start(SceneKeys.World, { isNewGame: true });
    });

    this.input.keyboard?.on('keydown-C', () => {
      if (this.saveManager.hasSave()) {
        this.scene.start(SceneKeys.World, { isNewGame: false });
      }
    });
  }
}

export class WorldScene extends Phaser.Scene {
  public constructor() {
    super(SceneKeys.World);
  }

  public create(): void {
    this.add.text(24, 24, 'World slice placeholder', { color: '#ffffff' });
    this.add.text(24, 52, 'Press B for battle, S to save', { color: '#dddddd' });

    this.input.keyboard?.on('keydown-B', () => {
      this.scene.start(SceneKeys.Battle, { mode: 'wild' });
    });
  }
}

export class BattleScene extends Phaser.Scene {
  public constructor() {
    super(SceneKeys.Battle);
  }

  public create(): void {
    this.add.text(24, 24, 'Battle slice placeholder', { color: '#ffffff' });
    this.add.text(24, 52, 'Press ESC to return', { color: '#dddddd' });

    this.input.keyboard?.on('keydown-ESC', () => {
      this.scene.start(SceneKeys.World);
    });
  }
}
