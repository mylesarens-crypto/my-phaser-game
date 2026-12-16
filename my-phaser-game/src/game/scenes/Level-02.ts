import { Scene, Math } from "phaser";
import { levels } from "../Utils/constants";
import { BaseLevel } from "./base-level";
import { Player } from "./entities/player";

export class Level02 extends BaseLevel {
  constructor() {
    super(levels.level02);
    this.nextLevel = levels.level03;
  }

  // provided by phaser, preloads assets like images
  create() {
    this.add.image(400, 300, "sky");

    this.player = new Player(this, 500, 400);

    this.platforms = this.physics.add.staticGroup();
    this.platforms.create(400, 568, "ground").setScale(2).refreshBody();

    this.platforms.create(150, 300, "ground");
    this.platforms.create(600, 200, "ground");
    this.platforms.create(50, 100, "ground");
    this.platforms.create(600, 400, "ground");

    this.stars = this.physics.add.group({
      key: "star",
      repeat: 18,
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

    this.scene.launch("GameUi");
    this.setupColliders();
  }

  update(_time: number, _delta: number): void {
    if (this.isGameOver) {
      this.scene.start("GameOver");
    }
    //this.updatePlayer();
  }
  // private updatePlayer() {
  //   const { left, right, up } = this.cursors;

  //   if (left.isDown) {
  //     this.player.setVelocityX(-200);
  //     this.player.anims.play("left", true);
  //   } else if (left.isUp && right.isUp) {
  //     this.player.setVelocityX(0);
  //     this.player.anims.play("stop", true);
  //   } else if (right.isDown) {
  //     this.player.setVelocityX(200);
  //     this.player.anims.play("right", true);
  //   } else if (left.isUp) {
  //     this.player.anims.play("left", false);
  //   } else if (left.isUp && right.isUp) {
  //     this.player.setVelocityX(0);
  //   }

  //   if (up.isDown && this.player.body.touching.down) {
  //     this.player.setVelocityY(-348);
  //     this.player.anims.play("up", true);
  //   }
  // }

  //   createPlayer() {
  //     this.player = this.physics.add.sprite(400, 400, "dude");
  //     this.player.setBounce(0.6);
  //     this.player.setCollideWorldBounds(true);

  //     this.anims.create({
  //       key: "left",
  //       frames: this.anims.generateFrameNumbers("dude", {
  //         start: 0,
  //         end: 3,
  //       }),
  //       repeat: -1,
  //       frameRate: 15,
  //     });

  //     this.anims.create({
  //       key: "right",
  //       frames: this.anims.generateFrameNumbers("dude", {
  //         start: 5,
  //         end: 8,
  //       }),
  //       repeat: -1,
  //       frameRate: 15,
  //     });
  //     this.anims.create({
  //       key: "up",
  //       frames: this.anims.generateFrameNumbers("dude", {
  //         start: 4,
  //         end: 4,
  //       }),
  //       repeat: -1,
  //       frameRate: 4,
  //     });

  //     this.anims.create({
  //       key: "stop",
  //       frames: this.anims.generateFrameNumbers("dude", {
  //         start: 4,
  //         end: 4,
  //       }),
  //       repeat: -1,
  //       frameRate: 4,
  //     });

  //     this.cursors = this.input.keyboard?.createCursorKeys();
  //   }
}
