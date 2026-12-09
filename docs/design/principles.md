# Design principles

1. Dark theme: near-black background, dark gray cards, white text.
2. One accent: blue (`#1e90ff`) for links, primary buttons, and focus.
3. Roboto throughout, with clamp()-based sizes on small screens.
4. Centered hero with one headline and one primary action.
5. Mobile first: the layout works at 360 px before it gains columns.
6. Navigation: logo on the left, links on the right, collapsing to a menu below 768 px.
7. No horizontal scrolling at any width. Only tables and code blocks scroll sideways.
8. Every color and size comes from a CSS variable in `frontend/src/styles/variables.css`.
9. Undefined variables are tracked in `docs/design/tokens.json` until a value is chosen.
10. Plain wording. No claims the product cannot do today.
