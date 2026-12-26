/** Everything a site can say about itself. All of it is optional: with nothing set the page is read as it is. */
export type Settings = {
  /** Shows a small "3D" button in a corner. Leave it out when the site has a button of its own. */
  button?: boolean | { label?: string; corner?: 'bottom-right' | 'bottom-left' | 'top-right' | 'top-left' };

  /** The element that scrolls, when it isn't the page itself. */
  scroller?: string;
  /** The part of the page to stand on the sheet. The whole page by default. */
  content?: string;
  /**
   * Other pages of the same site to set below this one on the same sheet, for sites that say a little
   * on each. `open` is something to click on that page before it is read.
   */
  pages?: (string | { at: string; name?: string; open?: string; settings?: PageSettings })[];
  /** What the first page is called in the list, when pages are joined. */
  name?: string;
  /** Width of the sheet in CSS pixels. Worked out from the content by default. */
  width?: number;

  /**
   * How to read the page's dark colours, if it has them: the class or attribute the site puts on
   * <html> (or `on`). The page is read that way without it ever showing. Leave it out to keep the
   * colours the visitor sees.
   */
  dark?: { add?: string; remove?: string; attribute?: [name: string, value: string]; on?: string };

  /** The list of sections on the left. Found from the menu and the headings by default. */
  sections?: { name: string; at: string }[];

  /** More pieces to stand up, or a different height for ones found already. Heights in CSS pixels, 2 to 12. */
  raise?: { at: string; by?: number }[];
  /** Pieces to leave lying flat. */
  flat?: string;
  /** Elements to leave off the sheet altogether, such as chat bubbles and cookie notices. */
  skip?: string;
  /** Elements that wait, invisible, for the visitor to scroll to them. They are read as if they had arrived. */
  reveal?: string;
  /** Multiplies every height. */
  height?: number;

  /** Drawings beside the sheet. `[]` for none. */
  shapes?: ShapeAt[];
  /** Names on a line beside the sheet, one for each piece found. `false` for none. */
  names?: false | { at: string; name: string };

  /** The parts of the scene that can be turned off. */
  rulers?: boolean;
  stars?: boolean;
  progress?: boolean;

  /** Turns a picture's address into one this site may copy, for pictures kept on another domain. */
  picture?: (src: string) => string;

  /** Words on the controls. */
  text?: { back?: string; sections?: string; open?: string };

  onOpen?: () => void;
  onClose?: () => void;
  /** Leaves the open view at `window.__curved3d`, for the checks in `bench/`. */
  debug?: boolean;
};

/** What may differ from one joined page to the next. */
export type PageSettings = Pick<Settings, 'content' | 'raise' | 'flat' | 'skip' | 'reveal' | 'names' | 'height' | 'scroller' | 'sections'>;

export type ShapeName = 'layers' | 'burst' | 'blossom' | 'pixels' | 'drums' | 'rings' | 'wave' | 'helix' | 'knot' | 'logo';
export type ShapeAt = {
  shape: ShapeName;
  /** The element it stands beside. */
  at: string;
  side?: 'left' | 'right';
  /** For `logo`: the inline <svg> to cut into slices, or path data drawn in a box of any size. */
  from?: string;
};

export type Curved3D = {
  /** Opens the view. False when it could not, and then the page is as it was. */
  open: () => Promise<boolean>;
  close: () => void;
  toggle: () => void;
  /** Fetches the code and the pictures ahead of a press. Good on hover and focus. */
  preload: () => void;
  readonly isOpen: boolean;
  /** The flat page as it was read, as a picture. For checking a site. */
  proof: () => Promise<string> | null;
  /** What was read off the page, while the view is open. For setting a site up. */
  report: () => Record<string, unknown> | null;
  /** Takes the button and any open view away. */
  destroy: () => void;
};
export declare function curved3d(settings?: Settings): Curved3D;
