import { Scene } from "phaser";
import { levels } from "../Utils/constants";

export class PreLoader extends Scene {
  constructor() {
    super(levels.PreLoader);
  }

  preload() {
    this.load.image("sky", "assets/sky.png");
    this.load.image("ground", "assets/platform.png");
    this.load.image("star", "assets/star.png");
    this.load.spritesheet("dude", "assets/dude.png", {
      frameWidth: 32,
      frameHeight: 48,
    });

    this.load.atlas("blocks", "assets/blocks.png", "assets/blocks.json");
  }

  create() {
    this.scene.start(levels.level01);
  }
}
