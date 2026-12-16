import { Scene, Math } from "phaser";

export class BaseLevel extends Scene {
  player: any; //Phaser.Types.Physics.Arcade.SpriteWithDynamicBody;
  platforms: any;
  stars: any;
  enemies: any;
  nextLevel: string;
  isGameOver: boolean = false;
  cursors: any;

  setupColliders() {
    this.physics.add.collider(this.player, this.platforms);
    this.physics.add.collider(this.stars, this.platforms);
    this.physics.add.collider(this.enemies, this.platforms);

    this.physics.add.overlap(
      this.player,
      this.stars,
      this.collectStar,
      undefined,
      this,
    );

    this.physics.add.overlap(
      this.player,
      this.enemies,
      this.playerHit,
      undefined,
      this,
    );
  }

  collectStar(player: any, star: any) {
    this.registry.inc("score", 1);
    star.destroy();

    let stars = this.stars.getChildren();
    if (stars.length === 0) {
      this.scene.start(this.nextLevel);
    }
  }

  playerHit(player: any, enemy: any) {
    console.log("Player hit!");
    this.isGameOver = true;
  }

  spawnSaw(): void {
    const saw = this.enemies.create(400, 200, "blocks", "saw");
    saw.setScale(0.25);
    saw.body.setAllowGravity(true);
    saw.setCollideWorldBounds(true);
    saw.setVelocityX(Math.Between(-500, 500));
    saw.setVelocityY(Math.Between(-500, 500));
    saw.setBounce(1);
  }

  spawnSpike(x: number, y: number): void {
    const saw = this.enemies.create(x, y, "blocks", "Spike");
    saw.setScale(0.25);
  }

  //   createPlayer() {
  //     this.player = this.physics.add.sprite(400, 400, "dude");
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
