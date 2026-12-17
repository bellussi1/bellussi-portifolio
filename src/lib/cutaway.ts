export function cutawaySvg() {
  const rows = (n: number) => Array.from({ length: n }, (_, i) => i);
  const serverBlock = `<g id="server-block"><path fill="var(--paper)" d="M0 0v-34l28-12 54 23v34L54 23Z"/><path fill="var(--face)" d="M0-34l54 23v34L0 0z"/><path fill="var(--line)" d="M54-11l28-12v34L54 23z"/>${rows(
    5,
  )
    .map((j) => `<path d="M5 ${j * 5 - 28}l36 15"/>`)
    .join("")}<path stroke="var(--red)" stroke-width="4" d="M46-8v5"/></g>`;
  const floors = rows(5)
    .map((i) => {
      let inside = "";
      if (i === 0)
        inside = `<path fill="var(--face)" d="M12 14H318V188H12Z"/><path fill="var(--blue)" d="M12 14H318V40H12Z"/><path fill="var(--paper)" d="M28 54h76v120H28zM120 54h184v120H120Z"/>${rows(
          5,
        )
          .map((j) => `<path stroke-width="4" d="M38 ${68 + j * 21}h${j === 0 ? 36 : 52}"/>`)
          .join(
            "",
          )}<path stroke="var(--red)" stroke-width="5" d="M136 142l35-44 25 14 28-39 26 36 35-19"/><path d="M136 68v88h152"/>`;
      else if (i === 1)
        inside = `<path stroke="var(--blue)" stroke-width="4" d="M44 46h126v112h116V46H170M44 46v112h126"/>${[
          44, 170, 286,
        ]
          .map((x) =>
            [46, 158].map((y) => `<circle cx="${x}" cy="${y}" r="23" fill="var(--face)" stroke-width="3"/>`).join(""),
          )
          .join("")}<circle cx="170" cy="46" r="13" fill="var(--red)"/>`;
      else if (i === 2)
        inside = rows(8)
          .map(
            (j) =>
              `<g transform="translate(${14 + j * 38} 20)"><rect width="30" height="160" fill="var(--face)"/><path fill="${j === 3 ? "var(--red)" : "var(--blue)"}" d="M0 0h30v22H0z"/>${rows(
                6,
              )
                .map((k) => `<path d="M5 ${33 + k * 21}h20"/>`)
                .join("")}</g>`,
          )
          .join("");
      else if (i === 4)
        inside = rows(6)
          .map(
            (j) =>
              `<g transform="translate(${(j % 3) * 104 + 14} ${j < 3 ? 14 : 110})"><rect width="94" height="78" fill="var(--face)"/><path stroke="var(--blue)" stroke-width="6" d="M20 38l18 18 35-36"/></g>`,
          )
          .join("");
      const servers =
        i === 3
          ? rows(8)
              .map(
                (j) =>
                  `<use href="#server-block" x="${205 + (j % 4) * 72 - (j < 4 ? 0 : 86)}" y="${55 + (j % 4) * 31 + (j < 4 ? 0 : 37)}"/>`,
              )
              .join("")
          : "";
      return `<g data-floor="${i}" style="--lift:${(i - 2) * 68}px" transform="translate(0 ${224 + i * 42})"><g class="slab"><g class="slab-focus"><g stroke="var(--muted)" stroke-width="1.25" fill="var(--face)">${[
        44, 246, 374, 576,
      ]
        .map((x, j) => `<path d="M${x} ${[87, 1, 227, 141][j]}v45l7-3v-42Z"/>`)
        .join(
          "",
        )}</g><path fill="var(--line)" d="M44 95l330 141 202-86v-10L246 0 44 86Z"/><path fill="var(--face)" d="M44 86l330 141v10L44 96Z"/><path fill="var(--paper)" d="M44 86L246 0l330 141-202 86z"/><g transform="matrix(1 .427 -1 .427 246 0)"><rect width="330" height="202" fill="url(#floor-grid)"/>${inside}</g>${servers}<path class="leader" d="M578 145h29l24-24" stroke="var(--muted)"/><circle class="terminal" cx="631" cy="121" r="5" fill="var(--muted)" stroke="var(--paper)"/><path class="edge" stroke-width="5" d="M44 91l330 141 202-86"/></g></g></g>`;
    })
    .reverse()
    .join("");
  return `<defs><pattern id="floor-grid" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M0 0H24V24H0ZM0 12H24M12 0V24" stroke="var(--muted)" stroke-width=".55" opacity=".55"/><path d="M2 2H9V7H2ZM14 2H21V9H14ZM3 14H10V21H3ZM15 14H20V20H15Z" fill="var(--line)" opacity=".55"/></pattern>${serverBlock}</defs>
<g stroke="var(--muted)" stroke-dasharray="4 5" class="projections">${[44, 246, 374, 576]
    .map((x, j) => `<path d="M${x} ${[174, 88, 315, 229][j]}v440"/>`)
    .join("")}</g>
<g class="foundation" stroke="var(--line)"><path d="M36 575 246 486 601 637 390 727Z" fill="var(--face)"/><path d="M36 582 390 734 601 644M36 589 390 741 601 651"/>${rows(
    12,
  )
    .map((j) => `<path d="M${56 + j * 28} ${582 + j * 12}v44l13 6v-44" fill="var(--line)"/>`)
    .join("")}</g>${floors}`;
}
