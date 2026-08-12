live link : https://skillpath-anshumancdx.framer.website/

you can also check https://waricrew-oa.vercel.app/ (recommended ) the reason is am new to framer and some layout issues are there in framer which will take time for me to figure out however the code is exactly the same at both places i deployed the same code here and it works perfect here.

# Skillpath — Framer Assignment

Landing page for a fictional learning platform built in Framer.

## Features

- Live course data from the assignment API
- Country-based currency selection
- Loading state
- Error state
- Empty state
- Retry functionality
- Search
- Price sorting
- Responsive 3/2/1 column course grid
- Refundable course badges
- Framer property controls

## API

- `/assignment/course-data`
- `/assignment/country-code`

Built with React + Framer Code Components.

## my note

note :

I focused first on making the course section resilient to the intentionally flaky API, particularly separating course loading from the country-code request so a currency failure doesn't take down the entire section. I also added search, price sorting, retry handling, skeleton loading, and a refundable badge.

The part I spent the most time on was getting the Code Component sizing and responsive behavior right inside Framer rather than treating it like a normal React application.

With two more days, I'd improve the visual system further, especially the mobile spacing and some of the loading/error states. I'd also add better accessibility around the interactive controls and test the component more systematically against different API failure combinations.

I'm reasonably happy with the functionality, but I think the visual polish could still be pushed further.

all commits are generated using [slothcommit](https://www.npmjs.com/package/slothcommit)
