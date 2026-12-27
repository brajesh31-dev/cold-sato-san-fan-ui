# Theme customization without breaking interactions

The gallery follows the sugar-blue, cream, pink and caramel café photography editorial. Each panel owns its stylesheet and local custom properties; there is no global theme framework. The different chapters use a common quiet printed-paper approach but individual interaction models remain distinct.

## 1. Choose a safe override location

For a local software reuse experiment, create your own stylesheet after the component's own stylesheet rather than modifying the tested original in place. Retain class names/IDs referenced by JavaScript. In the source checkout, inspect the component's design/tokens.json and design guide. For instance Tasting Tray defines ink #253e58, jade/red #9a4f62, paper #fff8e7, cream #fff9e8 and gold #cf995f. Names are implementation tokens, not necessarily literal color names.

Changing only paint values is different from structure. Removing a plate or replacing the token's numeric value will affect validation and focus; changes to layout need actual interaction/browser verification.

## 2. Preserve visual meaning

A selected dessert or proof should remain visually distinguishable; its button has a pressed state too. Match token, filled/empty place labels, readiness status and border feedback should remain readable without color alone. Avoid lowering contrast in headers, focus rings, muted status text or disabled controls.

At [Photo Border](../photo-border/index.html), use the component's own range and color inputs to test visual variation before editing CSS. At [Menu Poster](../menu-poster/index.html), switch Blue, Pink and Caramel themes through the actual select. In [Wall Gallery](../cafe-wall-gallery/index.html), mat color is tied to print record; changing CSS must not break a frame swap.

## 3. Artwork boundaries

The source repository contains original generated fan-inspired imagery. Copyright and underlying anime property are excluded from the software-only MIT grant. The historical v0.1.0 neutral edition staged geometric SVGs and rewrote relative artwork references. Strict v0.1.1 omits HTML, fan and replacement art; seven CSS-art dependent controls remain source-only rather than modifying runtime. When customizing reusable software for distribution supply your own appropriately licensed artwork and update attribution; never redistribute fan imagery under a blanket software license.

## 4. Verification checklist

Run component fixture and independent browser test at standard widths, including reduced motion. Check image decode, focus visibility, horizontal overflow and expected numeric summary. If modifying a CSS custom property in source, update actual token contract and documentation to match. Avoid hardcoding broad global selectors that leak into another panel. See [design system](DESIGN_SYSTEM.md), [accessibility](ACCESSIBILITY.md) and [performance](PERFORMANCE.md).
