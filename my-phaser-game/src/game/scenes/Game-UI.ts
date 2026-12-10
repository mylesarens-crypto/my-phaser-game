import { Scene } from "phaser";
import { levels } from "../Utils/constants";

export class GameUi extends Scene {
  scoreText: Phaser.GameObjects.Text;

  constructor() {
    super(levels.gameui);
  }

  create() {
    this.registry.events.on("changedata-score", this.updateScore, this);

    this.scoreText = this.add.text(10, 10, "Score: 0", {
      fontFamily: "Arial Black",
      fontSize: 34,
      color: "#ffffff",
    });
  }

  updateScore(parent: any, value: number

  ) {
    console.log("updateScore Executed", parent, value);
    this.scoreText.text = `Score: ${value}`;
  }
}
