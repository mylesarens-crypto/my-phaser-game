import { Scene, Physics, Scenes, GameObjects } from "phaser";

export class Player extends Physics.Arcade.Sprite {
  cursors: any;

  constructor(scene: Scene, x: number, y: number, texture: string = "dude") {
    super(scene, x, y, texture);

    scene.add.existing(this);
    scene.physics.add.existing(this);

    this.cursors = scene.input.keyboard?.createCursorKeys();

    this.setBounce(0.6);
    this.setCollideWorldBounds(true);

    scene.events.on(Scenes.Events.UPDATE, this.updatePlayer, this);

    this.once(GameObjects.Events.DESTROY, () => {
      scene.events.off(Scenes.Events.UPDATE, this.updatePlayer, this);
    });
  }

  private updatePlayer() {
    const { left, right, up } = this.cursors;

    if (left.isDown) {
      this.setVelocityX(-200);
      this.anims.play("left", true);
    } else if (left.isUp && right.isUp) {
      this.setVelocityX(0);
      this.anims.play("stop", true);
    } else if (right.isDown) {
      this.setVelocityX(200);
      this.anims.play("right", true);
    } else if (left.isUp) {
      this.anims.play("left", false);
    } else if (left.isUp && right.isUp) {
      this.setVelocityX(0);
    }

    if (up.isDown && this.body!.touching.down) {
      this.setVelocityY(-348);
      this.anims.play("up", true);
    }
  }
}
