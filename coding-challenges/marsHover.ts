// Given a 10x10 grid and a Rovercraft that accepts commands, create an API that can be used to send commands to the hovercraft.

// The rovercraft will accept commands in the form of a string of characters. The string will be a sequence of one of the following:
//   - 'L': turn left
//   - 'R': turn right
//   - 'M': move in the direction it is currently facing by one grid space

// The output is the final position and direction of the rovercraft after all commands have been executed in the format of a string joined by colons.
// E.g: 3:2:E

// If the rovercraft hits an obstacle, the output should be a string with the first character being a '0' and the rest of the string being the last position and direction before hitting the obstacle.
// E.g: 0:0:3:E (Obstacle at (0,4))

// A 10x10 Grid:
// [
//   ['', '', '', '', '', '', '', '', '', ''],
//   ['', '', '', '', '', '', '', '', '', ''],
//   ['', '', '', '', '', '', '', '', '', ''],
//   ['', '', '', '', '', '', '', '', '', ''],
//   ['', '', '', '', '', '', '', '', '', ''],
//   ['', '', '', '', '', '', '', '', '', ''],
//   ['', '', '', '', '', '', '', '', '', ''],
//   ['', '', '', '', '', '', '', '', '', ''],
//   ['', '', '', '', '', '', '', '', '', ''],
//   ['', '', '', '', '', '', '', '', '', ''],
// ]

// A directionMapping is necessary since we don't get the new direction upfront, rather we get L or R and we need to derive the new direction from the previous one.
/* const directionMapping = {
  N: { L: "W", R: "E" },
  S: { L: "E", R: "W" },
  E: { L: "N", R: "S" },
  W: { L: "S", R: "N" },
}; 
*/

// A movementMapping is necessary since we need to know what happens to the position when we move in a certain direction.
/* const movementMapping = {
  N: [-1, 0],  -> This means we add -1 to the ROW index (x) and 0 to the COLUMN index (y) when going North
  S: [1, 0],    -> This means we add 1 to the ROW index (x) and 0 to the COLUMN index (y) when going South
  E: [0, 1],    -> This means we add 0 to the ROW index (x) and 1 to the COLUMN index (y) when going East
  W: [0, -1],   -> This means we add 0 to the ROW index (x) and -1 to the COLUMN index (y) when going West
};
*/

class Grid {
  plateau: string[][];

  constructor(width: number, height: number) {
    this.plateau = Array.from({ length: height }, () => Array(width).fill(""));
  }

  setObstacle(x: number, y: number) {
    this.plateau[x][y] = "O";
  }

  showPlateau() {
    console.table(this.plateau);
  }
}

class Rovercraft {
  private grid: Grid;
  private position: number[];
  private facingDirection: "N" | "S" | "E" | "W";
  private hasReachedObstacle = false;
  private directionMapping = {
    N: { L: "W", R: "E" },
    S: { L: "E", R: "W" },
    E: { L: "N", R: "S" },
    W: { L: "S", R: "N" },
  };

  private movementMapping = {
    N: [-1, 0],
    S: [1, 0],
    E: [0, 1],
    W: [0, -1],
  };

  constructor(
    grid: Grid,
    position: number[] = [0, 0],
    facingDirection: "N" | "S" | "E" | "W" = "N"
  ) {
    this.position = position;
    this.facingDirection = facingDirection;
    this.grid = grid;
  }

  updateDirection(command: "L" | "R") {
    this.facingDirection = this.directionMapping[this.facingDirection][
      command
    ] as "N" | "S" | "E" | "W";
  }

  updatePosition() {
    const direction = this.facingDirection;
    const movementCoordinates = this.movementMapping[direction];
    this.position[0] += movementCoordinates[0];
    this.position[1] += movementCoordinates[1];

    if (this.position[0] < 0) {
      this.position[0] = this.grid.plateau.length - 1; // Wrap around for ROWS going up
    } else if (this.position[0] >= this.grid.plateau.length) {
      this.position[0] = 0; // Wrap around for ROWS going down
    }

    if (this.position[1] < 0) {
      this.position[1] = this.grid.plateau[0].length - 1; // Wrap around for COLUMNS going left
    } else if (this.position[1] >= this.grid.plateau[0].length) {
      this.position[1] = 0; // Wrap around for COLUMNS going right
    }

    // Makes sure we move back if we hit an obstacle and return early. Obstacle can be represented by anything other than an empty string in my implementation.
    if (this.grid.plateau[this.position[0]][this.position[1]] !== "") {
      this.position[0] -= movementCoordinates[0];
      this.position[1] -= movementCoordinates[1];
      this.hasReachedObstacle = true;
      return;
    }

    this.grid.plateau[this.position[0]][this.position[1]] = "R"; // Not in the challenge but good for visualization
  }

  execute(command: "L" | "R" | "M") {
    if (command === "L" || command === "R") {
      this.updateDirection(command);
    }

    if (command === "M") {
      this.updatePosition();
    }
  }

  process(commands: string) {
    commands
      .split("")
      .forEach((command) => this.execute(command as "L" | "R" | "M"));
  }

  getResult() {
    return this.hasReachedObstacle
      ? "0:" + this.position.join(":") + ":" + this.facingDirection // append '0' if obstacle is hit
      : this.position.join(":") + ":" + this.facingDirection;
  }
}

const marsGrid = new Grid(10, 10);
const rovercraft = new Rovercraft(marsGrid);

// RMMMM -> Obstacle at (0,3)
marsGrid.setObstacle(0, 4);
rovercraft.process("RMMMM");

console.log(rovercraft.getResult());
marsGrid.showPlateau();
