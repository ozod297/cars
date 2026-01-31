import { skeletonList, carsSkleton } from "./html-selection.js";
import { count } from "./constants.js";

export function skleton(show) {
  if (show) {
    for (let i = 0; i < count; i++) {
      let clone = carsSkleton.content.cloneNode(true);
      skeletonList.append(clone);
    }
  } else {
    skeletonList.style.display = "none";
  }
}
