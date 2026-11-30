const colorMap = {
  green: "#64d583",
  blue: "#91a8f9",
  orange: "#ee955e",
  pink: "#ee92d7",
  purple: "#aa8ef0",
  yellow: "#f5d770",
  default: "#64d583",
};

/**
 * Returns a hexadecimal string corresponding to the provided color name
 * string. If it isn't found in the colorMap object, colorMap.default is
 * returned.
 *
 * @param {string} colorName
 * @returns a hexadecimal string
 */
/**
 * Converts a color name to its hexadecimal value.
 * Returns the default color when the name is not found.
 * @param {string} colorName - The color name to look up.
 * @returns {string} The matching hexadecimal value or the default color.
 */
function stringToHex(colorName) {
  const color = colorMap[colorName];

  return color || colorMap.default;
}

/**
 * Accepts a hexadecimal string and returns the corresponding color name key,
 * if found in colorMap. If a match isn't found, null is returned.
 *
 * @param {string} hexValue
 * @returns a color name string
 */
/**
 * Finds the first color name whose hexadecimal value exactly matches the input.
 * @param {string} hexValue - The hexadecimal color value to look up.
 * @returns {string|null} The matching color name, or null if not found.
 */
function hexToString(hexValue) {
  const colorString = Object.keys(colorMap).find((key) => {
    return colorMap[key] === hexValue;
  });

  return colorString || null;
}

/**
 * Accepts an HTML element and removes all BEM "_color_" modifiers from its
 * class list.
 *
 * @param {HTMLElement} element
 */
/**
 * Removes every CSS class containing "_color_" from an HTML element.
 * @param {HTMLElement} element - The element whose color classes should be removed.
 * @returns {void}
 */
function removeColorClasses(element) {
  [...element.classList].forEach((cls) => {
    if (cls.includes("_color_")) {
      element.classList.remove(cls);
    }
  });
}

export { stringToHex, hexToString, removeColorClasses };
