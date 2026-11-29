// The section icons, from the sprite img/icons.svg. Each is drawn in currentColor, so it takes the
// colour of the text beside it, and is hidden from screen readers: the words next to it say the same.
export const ICON_SPRITE = 'img/icons.svg';

export const icon = (name) =>
  `<svg class="ic" aria-hidden="true" focusable="false"><use href="${ICON_SPRITE}#${name}"/></svg>`;

