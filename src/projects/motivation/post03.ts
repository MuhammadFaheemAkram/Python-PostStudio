import { definePost } from '../../lib/factories';

// 3 — The map: the projects in posting order, and the idea each one owns.
export default definePost({
  title: '10 backends, one idea each',
  highlightWord: 'one idea each',
  subtitle: 'Same order as the app series. Every project owns what’s new in it.',
  layout: 'seriesGrid',
  quote: 'Every post has to teach something the last one didn’t.',
  layoutData: {
    columns: 4,
    items: [
      { number: '01', name: 'Movie Explorer', concept: 'a first API, tested and deployed', highlighted: true },
      { number: '02', name: 'ConnectHub', concept: 'feeds, push and live chat' },
      { number: '03', name: 'SpendWise', concept: 'sign-in, money, SQL reports' },
      { number: '04', name: 'DevJourney', concept: 'content releases, a learning graph' },
      { number: '05', name: 'Momentum', concept: 'offline two-way sync' },
      { number: '06', name: 'Evently', concept: 'seats that never oversell' },
      { number: '07', name: 'RoamReady', concept: 'maps and trips with PostGIS' },
      { number: '08', name: 'TrackLite', concept: 'millions of events, counted once' },
      { number: '09', name: 'FlagKit', concept: 'one config, every phone, fast' },
      { number: '10', name: 'CryptoTracker', concept: 'live prices, exact numbers' },
    ],
    note: 'Each project ends with two more posts: the Android app and the iOS app on the new API.',
  },
  linkedInCaption: `Project 00 • Post 3/5 — Python Backends in Practice

Here's the whole map: 10 backends, and what each one is really about.

01 Movie Explorer: a first API, tested and deployed
02 ConnectHub: feeds, push notifications and live chat
03 SpendWise: sign-in, money that adds up, SQL reports
04 DevJourney: content releases and a learning graph
05 Momentum: offline two-way sync
06 Evently: bookings that never oversell
07 RoamReady: maps and shared trips with PostGIS
08 TrackLite: millions of analytics events, each counted once
09 FlagKit: one config, every phone, in milliseconds
10 CryptoTracker: live prices, every number exact

The order is the app series' order, minus the apps that never needed a server.

One rule for the whole series: an idea is explained once. If ConnectHub covers async Python, Evently doesn't explain it again; it builds on it.

So the number of posts follows the project, not a template. A small backend gets a few. A large one gets more. No filler.

And every project ends the same way: one post on the Android app and one on the iOS app, moved off their fake APIs and onto the real one.

Next post: the bar every one of these backends had to clear.

Which of these would you build first? 👇

#Python #FastAPI #PostgreSQL #BackendDevelopment #SystemDesign #SoftwareArchitecture #OpenSource #Roadmap #LearningInPublic`,
});
