// Top-down layout of the warehouse, in meters.
// Two identical aisles, 3 m wide. Each forklift lives in one aisle and only
// ever moves along that aisle's centerline (pure linear travel).
//
//   x = 0                                                          x = AISLE_LENGTH
//   |  PICK        ROT_LEFT                     ROT_RIGHT      DROP  |
//   |   *------------|--------------------------|---------------*    |
//   left end (cube source)                        start / right end (output)
//
// Rotation is only legal on the two rotation lines. The short stretches
// between a station and its rotation line are driven in reverse, so the
// forklift never turns outside a marked line.

export const AISLE_WIDTH = 3;
export const AISLE_LENGTH = 20;
export const AISLE_GAP = 2;

export const PICK_X = 1.2; // left end of the aisle: cube source
export const DROP_X = 18.8; // right end / start of the aisle: output
export const ROT_LEFT_X = 3.5; // left rotation line
export const ROT_RIGHT_X = 16.5; // right rotation line

export const HEADING_LEFT = 180;
export const HEADING_RIGHT = 0;

// Forklift kinematics.
export const TRAVEL_SPEED = 2.2; // m/s forward
export const REVERSE_SPEED = 1.1; // m/s in reverse (station <-> rotation line)
export const TURN_RATE = 75; // deg/s, in place, on a rotation line
export const HANDLE_TIME = 0.7; // s to pick or to place one cube

export const RACK_SLOTS = 2; // two racks per forklift
export const SUPPLY_PER_AISLE = 12;

export const AISLES = [
  { id: "A", label: "Pasillo A", centerY: AISLE_WIDTH / 2 },
  { id: "B", label: "Pasillo B", centerY: AISLE_WIDTH + AISLE_GAP + AISLE_WIDTH / 2 },
];

export const SCENE_WIDTH = AISLE_LENGTH;
export const SCENE_HEIGHT = AISLE_WIDTH * 2 + AISLE_GAP;
