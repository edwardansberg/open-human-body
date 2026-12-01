// Places: named camera positions that the app lists under "Places".
//
// A place either frames a box from a direction (`fit`), which adapts to the
// window's shape, or names an exact camera position (`view`), which is what
// a spot inside a cavity needs.
//
// To add an exact one: move the camera where you want it in the running app,
// run `ohb.getView()` in the browser console and paste the numbers here.
// To frame a part or a set: run `ohb.boundsOf('FMA7088')` for the box.
// Coordinates are metres: x to the body's left, y up from the floor, z to
// the front. docs/dev/add-a-place.md has the full steps.
import type { Vec3 } from '../model/types';
import type { NavigationMode, View } from '../viewer/navigation';

export interface PlaceDefinition {
  id: string;
  name: string;
  /** One short line shown under the name. */
  about: string;
  /** An exact camera position. Give this or `fit`. */
  view?: View;
  /** A box to frame, seen from `direction` (from the box towards the camera). */
  fit?: { min: Vec3; max: Vec3; direction: Vec3 };
  /** Layers that are switched on when the place is opened. */
  layers: string[];
  /** Layers that are switched off, because they would block the view. */
  hide?: string[];
  /** Id of a part or set to select, with everything else see-through. */
  select?: string;
  /** The navigation mode to switch to. Inside a cavity, fly mode fits. */
  mode: NavigationMode;
}

export const PLACES: PlaceDefinition[] = [
  {
    id: 'whole-body',
    name: 'Whole body',
    about: 'From the front',
    fit: { min: [-0.334, 0, -0.045], max: [0.333, 1.72, 0.247], direction: [0, 0.02, 1] },
    layers: [],
    mode: 'orbit',
  },
  {
    id: 'head',
    name: 'Head',
    about: 'The skull from the front left',
    fit: { min: [-0.076, 1.5, -0.018], max: [0.075, 1.714, 0.191], direction: [0.55, 0.12, 1] },
    layers: ['skeleton'],
    mode: 'orbit',
  },
  {
    id: 'face',
    name: 'Face',
    about: 'Muscles of the face and of chewing, with nerves and vessels',
    fit: { min: [-0.075, 1.5, 0.05], max: [0.075, 1.7, 0.2], direction: [0.45, 0.05, 1] },
    layers: ['skeleton', 'muscles', 'nervous', 'vessels'],
    mode: 'orbit',
  },
  {
    id: 'left-knee',
    name: 'Left knee',
    about: 'Ligaments and menisci of the joint',
    fit: { min: [0.04, 0.42, 0.0], max: [0.15, 0.56, 0.13], direction: [0.5, 0.1, 1] },
    layers: ['skeleton'],
    hide: ['muscles', 'nervous', 'vessels', 'organs', 'skin'],
    mode: 'orbit',
  },
  {
    id: 'nose-inside',
    name: 'Inside the nose',
    about: 'In the right nasal passage, looking back to the throat',
    view: { position: [-0.007, 1.567, 0.178], target: [-0.007, 1.567, 0.12] },
    layers: ['skeleton'],
    mode: 'fly',
  },
  {
    id: 'ear-inside',
    name: 'Inside the ear',
    about: 'Eardrum, ossicles, cochlea and canals of the left ear; drawn by hand, schematic',
    fit: { min: [0.029, 1.578, 0.075], max: [0.045, 1.593, 0.092], direction: [1, 0.3, 0.75] },
    layers: ['skeleton', 'organs'],
    hide: ['skin'],
    select: 'OHB-left-ear',
    mode: 'orbit',
  },
  {
    id: 'heart',
    name: 'Heart',
    about: 'Chambers, valves and coronary vessels',
    fit: { min: [-0.036, 1.253, 0.07], max: [0.079, 1.358, 0.177], direction: [0.25, 0.1, 1] },
    layers: ['organs', 'vessels'],
    select: 'FMA7088',
    mode: 'orbit',
  },
  {
    id: 'brain',
    name: 'Brain',
    about: 'From the left side',
    fit: { min: [-0.07, 1.543, -0.01], max: [0.069, 1.709, 0.17], direction: [1, 0.15, 0.25] },
    layers: ['nervous'],
    select: 'FMA50801',
    mode: 'orbit',
  },
  {
    id: 'lungs',
    name: 'Lungs',
    about: 'The five lobes inside the rib cage',
    fit: { min: [-0.135, 1.19, 0.01], max: [0.135, 1.46, 0.2], direction: [0.35, 0.1, 1] },
    layers: ['skeleton', 'organs'],
    select: 'ZA-set-lungs',
    mode: 'orbit',
  },
  {
    id: 'spinal-cord',
    name: 'Spinal cord',
    about: 'The cord, its roots and ganglia, from behind',
    fit: { min: [-0.05, 0.9, -0.01], max: [0.05, 1.56, 0.08], direction: [0.6, 0.1, -1] },
    layers: ['skeleton', 'nervous'],
    select: 'ZA-set-spinal-cord-and-roots',
    mode: 'orbit',
  },
  {
    id: 'right-hand',
    name: 'Right hand',
    about: 'Bones, muscles, vessels and nerves of the hand',
    fit: { min: [-0.324, 0.731, 0.112], max: [-0.219, 0.875, 0.195], direction: [-0.35, 0.15, 1] },
    layers: ['skeleton', 'muscles', 'vessels', 'nervous'],
    mode: 'orbit',
  },
];
