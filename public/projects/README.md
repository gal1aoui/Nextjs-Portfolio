# Project images

Per-project visual assets consumed by `components/projects/data` (the
`images` field on each project definition). `DeviceMockup` shows live
captures in a laptop and a phone frame; `ProjectCover` shows the flat cover.

Convention: one folder per project id.

```
public/projects/<project-id>/
  desktop.webp   1280x800 capture of the live site, shown in the laptop frame
  mobile.webp    540px wide capture of the mobile view, shown in the phone frame
  cover.webp     1280x720 (16:9) flat cover, auto-detected
```

## Adding or refreshing captures

1. Capture the live site only once the page has fully loaded (fonts, images
   and any intro animation): desktop at 1280x800, mobile at a phone viewport
   such as 390x844.
2. Save them as `desktop.png` and `mobile.png` (or `.jpg`) in the project's
   folder and run `npm run covers:optimize`. It writes `desktop.webp`,
   `mobile.webp` and a fresh `cover.webp` (a top-anchored 16:9 crop of the
   desktop capture), then deletes the sources.
3. Declare the captures on the project's definition in
   `components/projects/data/definitions.ts`:

```ts
images: {
  desktop: "/projects/<project-id>/desktop.webp",
  mobile: "/projects/<project-id>/mobile.webp",
},
```

Captures are not auto-detected: the mockup needs `images.desktop`, and falls
back to the flat cover without it or when the file fails to load. The phone
frame appears only when `images.mobile` is set as well.

## Cover only

A project with a single image can drop `image.png|jpg|webp` or
`cover.png|jpg` into its folder instead: `npm run covers:optimize` turns it
into `cover.webp`, which `ProjectCover` picks up by convention, with no code
change. An explicit `images.cover` overrides the convention.

Until a project has any image, the UI renders a gradient placeholder, and a
listed but missing file falls back to that placeholder at runtime too.
