import { Scene, Math } from "phaser";
import { levels } from "../Utils/constants";
import { BaseLevel } from "./base-level";
import { Player } from "./entities/player";
import { Level02 } from "./Level-02";

export class Level03 extends BaseLevel {
  constructor() {
    super(levels.level03);
    this.nextLevel = levels.level03;
  }

  // provided by phaser, preloads assets like images
  create() {
    this.add.image(400, 300, "sky");

    this.player = new Player(this, 500, 400);

    this.platforms = this.physics.add.staticGroup();
    this.platforms.create(400, 568, "ground").setScale(2).refreshBody();

    this.platforms.create(450, 350, "ground");
    this.platforms.create(200, 300, "ground");
    this.platforms.create(400, 150, "ground");
    

    this.stars = this.physics.add.group({
      key: "star",
      repeat: 22,
      setXY: { x: 15, y: 0, stepX: 70 },
    });

    for (const star of this.stars.getChildren()) {
      star.setBounce(Math.FloatBetween(0.6, 0.8));
      star.setCollideWorldBounds(true);
      star.setVelocity(Math.FloatBetween(-200, 200), 20);
      star.setGravityY(Math.FloatBetween(0, 200));
    }

    this.enemies = this.physics.add.group();
    this.spawnSaw();
    this.spawnSaw();
    this.spawnSaw();

    this.scene.launch("GameUi");
    this.setupColliders();
  }

  update(_time: number, _delta: number): void {
    if (this.isGameOver) {
      this.scene.start("GameOver");
    }
    
  }
}