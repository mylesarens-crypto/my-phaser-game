import { Scene, Math } from "phaser";

export class MainGame extends Scene {
  player: Phaser.Types.Physics.Arcade.SpriteWithDynamicBody;
  platforms: any;
  stars: any;
  saws: any;
  saw: any;

  isGameOver: boolean = false;

  cursors: any;

  constructor() {
    super("MainGame");

    console.log("MainGame constuctor");
  }

  Init() {
    this.registry.set("score", 0);
  }

  // provided by phaser, preloads assets like images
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
    this.add.image(400, 300, "sky");

    this.platforms = this.physics.add.staticGroup();
    this.platforms.create(400, 568, "ground").setScale(2).refreshBody();
    this.platforms.create(50, 350, "ground");
    this.platforms.create(700, 150, "ground");
    this.platforms.create(20, 200, "ground");

    this.stars = this.physics.add.group({
      key: "star",
      repeat: 11,
      setXY: { x: 15, y: 0, stepX: 70 },
    });

    for (const star of this.stars.getChildren()) {
      star.setBounce(Math.FloatBetween(0.6, 0.8));
      star.setCollideWorldBounds(true);
      star.setVelocity(Math.FloatBetween(-200, 200), 20);
      star.setGravityY(Math.FloatBetween(0, 200));
    }

    this.saws = this.physics.add.group();
    this.spawnSaw();
    this.spawnSaw();

    this.createPlayer();

    // this.saw = this.physics.add.sprite(400, 200, "blocks", "saw");
    // this.saw.setScale(0.25);
    // this.saw.body.setAllowGravity(false);
    // this.saw.setCollideWorldBounds(true);
    // this.saw.setVelocityX(Math.Between(100, 500));
    // this.saw.setVelocityY(Math.Between(100, 500));
    // this.saw.setBounce(1);


    
    this.physics.add.collider(this.player, this.platforms);
    this.physics.add.collider(this.stars, this.platforms);
    this.physics.add.collider(this.saws, this.platforms);

    this.physics.add.overlap(
      this.player,
      this.stars,
      this.collectStar,
      undefined,
      this,
    );

    this.physics.add.overlap(
      this.player,
      this.saws,
      this.playerHit,
      undefined,
      this,
    );

    this.scene.launch("GameUi");
  }

  update(_time: number, _delta: number): void {
    if (this.isGameOver) {
      this.scene.start("GameOver");
    }
    this.updatePlayer();
  }
  private updatePlayer() {
    const { left, right, up } = this.cursors;

    if (left.isDown) {
      this.player.setVelocityX(-200);
      this.player.anims.play("left", true);
    } else if (left.isUp && right.isUp) {
      this.player.setVelocityX(0);
      this.player.anims.play("stop", true);
    } else if (right.isDown) {
      this.player.setVelocityX(200);
      this.player.anims.play("right", true);
    } else if (left.isUp) {
      this.player.anims.play("left", false);
    } else if (left.isUp && right.isUp) {
      this.player.setVelocityX(0);
    }

    if (up.isDown && this.player.body.touching.down) {
      this.player.setVelocityY(-348);
      this.player.anims.play("up", true);
    }
  }

  collectStar(player: any, star: any) {
    this.registry.inc("score", 1);
    star.destroy();
  }

  playerHit(player: any, enemy: any) {
    console.log("Player hit!");
    this.isGameOver = true;
  }

  spawnSaw(): void {
    const saw = this.saws.create(400, 200, "blocks", "saw");
    saw.setScale(0.25);
    saw.body.setAllowGravity(true);
    saw.setCollideWorldBounds(true);
    saw.setVelocityX(Math.Between(-500, 500));
    saw.setVelocityY(Math.Between(-500, 500));
    saw.setBounce(1);
  }

  createPlayer() {
this.player = this.physics.add.sprite(400, 400, "dude");
    this.player.setBounce(0.6);
    this.player.setCollideWorldBounds(true);

    this.anims.create({
      key: "left",
      frames: this.anims.generateFrameNumbers("dude", {
        start: 0,
        end: 3,
      }),
      repeat: -1,
      frameRate: 15,
    });

    this.anims.create({
      key: "right",
      frames: this.anims.generateFrameNumbers("dude", {
        start: 5,
        end: 8,
      }),
      repeat: -1,
      frameRate: 15,
    });
    this.anims.create({
      key: "up",
      frames: this.anims.generateFrameNumbers("dude", {
        start: 4,
        end: 4,
      }),
      repeat: -1,
      frameRate: 4,
    });

    this.anims.create({
      key: "stop",
      frames: this.anims.generateFrameNumbers("dude", {
        start: 4,
        end: 4,
      }),
      repeat: -1,
      frameRate: 4,
    });

    this.cursors = this.input.keyboard?.createCursorKeys();
  }
}
