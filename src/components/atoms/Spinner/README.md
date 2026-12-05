> **Multiple instances.** If you add an HTML ID to the spinner, give each instance a unique ID so multiple spinners can appear on the same page.

# Spinner

`import { Spinner } from 'atoms'` provides the custom loading indicator. Pass a CSS length such as `size="75px"` to set both dimensions of the root box. The root exposes a status role with the accessible label “Loading”. The decorative spans are hidden from assistive technology.

[styles.css](styles.css) drives a shared 6.612-second cycle. The row turns between sets of vertical movements. The center ball travels in the opposite direction from the outer balls, and delayed pseudo-elements create trails that fade during each turn. Ball dimensions are relative to the root box, and colors come from [the global CSS variables](../../../variables.css).

The current markup uses classes and assigns no IDs. With reduced motion enabled, the three dots are static and the trails are hidden. Open `/prototype` to see the Spinner in isolation.
