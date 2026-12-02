/**
 * Sends visitors of the retired trian27.github.io address to the same path on
 * triandnguyen.com, so old links such as /assets/ANL_2025_Certificate.pdf keep working.
 */
const NEW_ORIGIN = "https://triandnguyen.com";

location.replace(NEW_ORIGIN + location.pathname + location.search + location.hash);
