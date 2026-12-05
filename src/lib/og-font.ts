// Loads Bricolage Grotesque (the site's display face) for next/og images, subset to `text`.
// Google Fonts serves TTF when no browser User-Agent is sent, which is what Satori needs.
// Returns [] on failure so the image still renders with the default font.
export async function loadDisplayFont(text: string, weights: (500 | 800)[] = [800]) {
  try {
    const fonts = await Promise.all(
      weights.map(async (weight) => {
        const url = `https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@${weight}&text=${encodeURIComponent(text)}`;
        const css = await (await fetch(url)).text();
        const src = /src: url\((.+?)\) format\('(?:opentype|truetype)'\)/.exec(css)?.[1];
        if (!src) throw new Error("font url not found");
        const data = await (await fetch(src)).arrayBuffer();
        return { name: "Bricolage", data, weight, style: "normal" as const };
      }),
    );
    return fonts;
  } catch {
    return [];
  }
}
