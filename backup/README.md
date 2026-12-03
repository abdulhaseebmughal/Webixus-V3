# Backup of earlier versions

Copies of sections as they were before they were replaced, so any of them can be put back.
This folder is not part of the site build (it is excluded in tsconfig.json).

| File | What it is | Put it back by |
| --- | --- | --- |
| `WhyChoose.original.tsx` | Home "Why Choose Webixus" with the dark image background, before the walking-crowd version | In `src/app/page.tsx` use `WhyChoose` instead of `WhyChooseCrowd` (the file is still in `src/components/WhyChoose.tsx`) |
| `Hero.image-background.tsx` | Home hero with the photo background, before the lime glow horizon | Copy over `src/components/Hero.tsx` |
| `About.flat-logo.tsx` | Home 2nd section with the flat green logo, before the metallic orb | Copy over `src/components/About.tsx` |
| `Faq.flat-logo.tsx` | FAQ with the flat logo shapes, before the 3D model | Copy over `src/components/Faq.tsx` |

Also still in the project and unused: `src/components/Services.tsx` (the cards version of the home Solutions
section, replaced by `ServicesFolders.tsx` in `src/app/page.tsx`).
