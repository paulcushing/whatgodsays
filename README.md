# What God Says About You

[WhatGodSaysAbout.Me](https://whatgodsaysabout.me) is a simple app for reminding you who Jesus says that you are, when you're following Him. Created using NextJS.

## Contribute

You're welcome to make pull requests if you have something to contribute. I'm open to suggestions as well. Contact me on my blog, [thePaulCushing.com](https://www.thepaulcushing.com/about/).

## Developing

Use Node.js 24. If you use nvm, run `nvm install 24` and `nvm use 24` from the project root before installing dependencies.

Once you've cloned this project and installed dependencies with `npm install` (or `pnpm install` or `yarn`), start a development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Checking changes

Run `npm ci` to install the locked dependencies. Run these checks before merging.
Next.js 16 runs linting separately from the production build.

```bash
npm run lint
npm run typecheck
npm test
npm run build
```
