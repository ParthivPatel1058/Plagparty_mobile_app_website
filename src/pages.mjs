// Makes the theme pages (one search theme each) out of download.html's frame, plus sitemap.xml. Run: node src/pages.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import vm from 'node:vm';
const SITE = 'https://plagpartysolutions.vercel.app', APP = 'https://app.plagparty.workers.dev';
const APK = 'https://github.com/ParthivPatel1058/Plagparty_mobile_app_website/releases/latest/download/PLAGPARTY.apk';
const frame = readFileSync('download.html', 'utf8').replace(/\r\n/g, '\n');
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const cards = (list) => `<div class="cards3">${list.map(([h, p]) => `<article class="gcard"><h3>${h}</h3><p>${p}</p></article>`).join('\n')}</div>`;
const steps = (list) => `<div class="cards3">${list.map(([h, p], i) => `<article class="gcard"><span class="num">${i + 1}</span><h3>${h}</h3><p>${p}</p></article>`).join('\n')}</div>`;
const sec = (eyebrow, h2, body) => `<section class="wrap sec"><div class="sec-head"><p class="eyebrow">${eyebrow}</p><h2>${h2}</h2></div>${body}</section>`;

// The games: names and descriptions come from the game pack itself. Left out: three that are played with Vietnamese words.
const box = { window: {} }; vm.runInNewContext(readFileSync(process.argv[2] ?? 'E:/plagsocialapp/public/duo/js/games-i18n.js', 'utf8'), box);
const G = box.GAMES_EN_DATA, ONLINE = ['battleship', 'seabattleplus', 'submarinehunt'], SKIP = ['noitu', 'wordduel', 'typingrace'];
const GROUPS = {
  'Classic board games': 'tictactoe ultimatettt connectfour gomoku reversi checkers minichess morris mancala dotsandboxes domino snakesladders pentago nim hex',
  'Strategy games for two': 'quoridor hive tak kamisado amazons isolation breakthrough konane coganh laserchess pathlockduel hunterswarm orderchaos sim sprouts colorwar territorywar stratego',
  'Arcade and action': 'pong poolbattle artillery slingshotbattle tankarena dashdodge reactionduel tugofwar fishingfrenzy crystalconquest dicebattle timeloopduel dungeonrival basedefenseduel robotfactorywar',
  'Guess, bluff and dice': 'battleship seabattleplus submarinehunt hiddenassassin trapmansion minesweeper treasure bullscows codebreakerduel hangman twentyquestions drawguess memory liarsdice pig yahtzee blackjackduel numberduel rpsplus prisonersdilemma auctionwar tycoon',
  'Play together, not against': 'coopdefense boxpush mazecoop defusebomb',
};
const listed = Object.values(GROUPS).join(' ').split(' ');
const odd = Object.keys(G).filter((k) => !SKIP.includes(k) && !listed.includes(k)).concat(listed.filter((k) => !G[k]));
if (odd.length || new Set(listed).size !== listed.length) throw new Error('Game list is off: ' + odd);
const first = (s) => s.replace(/\s*\(Online only\)/i, '').match(/^.*?[.!](?=\s|$)|^.*$/)[0];
const games = Object.entries(GROUPS).map(([name, ids]) => `<h3 class="g-head">${name}</h3><ul class="g-list">${ids.split(' ').map((id) =>
  `<li><a href="${APP}/duo/index.html${ONLINE.includes(id) ? '' : '#play/' + id}">${esc(G[id].name)}</a> ${esc(first(G[id].description))}</li>`).join('')}</ul>`).join('\n');

const PAGES = [
  { url: 'party-rooms', name: 'Party rooms', title: 'Virtual Party App with Video Calls & Games | PLAGPARTY',
    desc: 'PLAGPARTY is a free virtual party app: open a private room, video call your friends, play games and listen to music together. Made in India for Android.',
    eyebrow: 'Party rooms', h1: 'A virtual party app<br />for <span class="hl">real friends.</span>',
    lead: 'Open a private party room, send the link, and your group is on a video call with games and music already inside. No feed, no strangers.',
    body: sec('What happens in a room', 'More than a group video call.', cards([
      ['Video or just voice', 'Join with your camera, or keep it off and use the room as a voice chat. You choose every time, and you can change in the middle.'],
      ['Games inside the call', 'Play Doodle Dash, Connect Four, Tic-Tac-Toe, Werewolf and more <a href="/duo-games">two player games</a> without leaving your friends.'],
      ['Music for everyone', 'Start <a href="/listen-together">Party Jam</a> and the whole room hears the same song at the same second.'],
      ['Face filters', 'Fun AR face filters for video calls. They run on your phone, so your face data is not sent anywhere.'],
      ['Private by default', 'A room opens for the people you invite. You can report or block anybody.'],
      ['Plag Guy helps out', 'Stuck for an idea? Ask Plag Guy, the AI friend who speaks Hindi, English and Hinglish.']]))
      + sec('How to start', 'An online hangout in one minute.', steps([
      ['Open PLAGPARTY', `Get the <a href="/download">Android app</a>, or use the <a href="${APP}">web app</a> on a laptop or iPhone.`],
      ['Start a room', 'Tap Start a party. Your room has its own invite link.'],
      ['Send the link', 'Drop it in your group chat. Friends ke saath video call, bas ek tap.']])),
    faq: [['Is PLAGPARTY free?', 'Yes. Rooms, calls and games are free.'],
      ['How many friends can join a room?', 'Rooms are made for small groups of friends. Video goes straight between your phones, so a handful of people gives the best picture.'],
      ['Can I join from an iPhone?', 'Yes, with the web app in the browser. The installed app is for Android.'],
      ['Can strangers find my room?', 'No. People come in with your invite.']] },
  { url: 'duo-games', name: '2 player games', title: 'Two Player Games Online: 70+ Free Duo Games | PLAGPARTY',
    desc: 'Play 70+ free two player games online with a friend: Connect Four, Checkers, Battleship, Pong and more. One phone, vs computer, or online with a room code.',
    eyebrow: 'Duo games', h1: '<span class="hl">Two player games</span><br />online, free.',
    lead: 'More than 70 games for two. Share one phone, play against the computer, or play online with a friend using a 4-digit room code. Tap a game and it opens in your browser.',
    action: ['Play now', `${APP}/duo/index.html`],
    body: sec('Three ways to play', 'Pick how you play.', cards([
      ['On one phone', 'Sit together and take turns on the same screen. No second device needed.'],
      ['Against the computer', 'Nobody around? Many games have a computer player you can practise with.'],
      ['Online with a friend', 'Create a room, share the 4-digit code, and play from two different places.']]))
      + sec('The games', 'All the 2 player games.', games),
    faq: [['Do I need to download anything?', 'No. The games open in the browser on a phone or a laptop. The Android app has them too, and there they also work offline on one phone.'],
      ['Do I need an account?', 'Not for these games in the browser. You sign in when you want party rooms, chat and calls.'],
      ['How do I play online with a friend?', 'Open a game, choose online, create a room and send your friend the 4-digit code.'],
      ['Which game should we try first?', 'Connect Four and Dots &amp; Boxes take two minutes. Quoridor and Hive are great when you want to think.']],
    credit: 'The game pack is based on <a href="https://github.com/tridpt/TwoPlayerGames" rel="noopener">TwoPlayerGames</a> by tridpt (MIT licence).' },
  { url: 'werewolf', name: 'Werewolf', title: 'Werewolf Game Online with Friends, Free | PLAGPARTY',
    desc: 'Play the Werewolf (Mafia) game online with friends, free. No narrator needed: the app deals the roles, runs the night and counts the votes. From 3 players.',
    eyebrow: 'Werewolf', h1: 'Werewolf online<br />with <span class="hl">your friends.</span>',
    lead: 'The party game of secret roles and bad liars, also known as Mafia. PLAGPARTY is the narrator, so everybody gets to play.',
    body: sec('How a round goes', 'Night, day, vote.', steps([
      ['Night falls', 'The werewolves pick someone to eat. The Seer checks one person. The Doctor saves one person, maybe themselves.'],
      ['Morning comes', 'The app says who is gone. Now talk. Who is too quiet? Who is too helpful?'],
      ['The village votes', 'Everybody picks a suspect. The one with the most votes is out. A tie means nobody goes. Then night falls again.']]))
      + sec('The roles', 'Who you might be.', cards([
      ['Werewolf', 'Pick someone to eat each night, and blend in by day. There is one wolf for every four players, and always at least one.'],
      ['Seer', 'Each night, check one person: wolf or not? In the game from 4 players.'],
      ['Doctor', 'Each night, save one person. You may save yourself. In the game from 5 players.'],
      ['Villager', 'No special power, only your nose for lies. Find the wolves and vote them out.'],
      ['How the village wins', 'Every werewolf has been voted out.'],
      ['How many players?', 'It starts at 3. It gets really good from 6, when there are enough people to suspect.']]))
      + sec('Tips', 'Win more often.', cards([
      ['As a wolf', 'Agree with others early. A wolf who leads every vote is easy to spot.'],
      ['As the Seer', 'Do not say who you are on day one. The wolves are listening.'],
      ['On a call', 'Play it in a <a href="/party-rooms">party room</a> on video. Faces give away more than words.']])),
    faq: [['Is Werewolf the same as Mafia?', 'The idea is the same: a hidden few against everybody else. The names of the roles are different.'],
      ['Do we need a narrator?', 'No. The app runs the night, the votes and the results.'],
      ['Is it free?', 'Yes, on Android and in the web app. You sign in first, so your friends can see it is you.']] },
  { url: 'whiteboard', name: 'Whiteboard', title: 'Online Whiteboard with Friends, Free | PLAGPARTY',
    desc: 'A free online whiteboard for friends and study groups: draw together live, see everybody’s cursor, and open a PDF or PowerPoint to mark it up.',
    eyebrow: 'Whiteboard', h1: 'An online whiteboard<br />to <span class="hl">share.</span>',
    lead: 'Draw, plan and study on one board, live. Everybody sees every line as it is drawn, and whose cursor is where.',
    body: sec('What you can do', 'Paper, but together.', cards([
      ['Draw live', 'Pen, shapes, arrows and text. Send the invite link and friends join the same board.'],
      ['Open a PDF or PPTX', 'Every page becomes a picture you can draw on. Good for notes, slides and past papers.'],
      ['See who is here', 'Named cursors and a count of how many people are drawing.']]))
      + sec('Study together', 'A virtual study room with your own people.', cards([
      ['Before an exam', 'Open last year’s paper as a PDF and solve it together, one question each.'],
      ['Group projects', 'Plan a hackathon, a fest or a presentation where everybody can add something.'],
      ['Then take a break', 'The same friends are one tap away from a <a href="/duo-games">quick game</a>.']])),
    faq: [['Is the whiteboard free?', 'Yes.'],
      ['Where is my board saved?', 'On your own device. Keep a copy of anything important, and know that links to imported pages last 30 days.'],
      ['Does it open old .ppt files?', 'No. Save it as .pptx or PDF first.'],
      ['Phone or laptop?', 'Both. A laptop or tablet gives you more room to draw.']],
    credit: 'The board is built on <a href="https://excalidraw.com" rel="noopener">Excalidraw</a> (MIT licence).' },
  { url: 'listen-together', name: 'Listen together', title: 'Listen to Music Together Online, in Sync | PLAGPARTY',
    desc: 'Listen to music together online with friends: same song, same second, for everybody in the room. Bollywood, Punjabi, India’s top 100 and more. Free.',
    eyebrow: 'Party Jam', h1: 'Listen to music<br /><span class="hl">together,</span> online.',
    lead: 'Party Jam plays the same song at the same second for everybody in the room. No more “3, 2, 1, play”.',
    body: sec('Party Jam', 'One room, one speaker.', cards([
      ['In sync', 'When the song changes, it changes for everybody. Someone who joins late lands in the same place.'],
      ['Indian music first', 'India’s top 100, Bollywood, Punjabi and moods, along with charts from five more countries.'],
      ['Disco Mode', 'Turns the <a href="/party-rooms">party room</a> into a dance floor while you stay on the call.']]))
      + sec('How to start', 'Three taps to a jam.', steps([
      ['Open a room', 'Start a party in the app or the web app.'],
      ['Invite your friends', 'Send the link to your group.'],
      ['Pick a song', 'Open the music in the room and choose. Everybody hears it.']])),
    faq: [['Do my friends need a music subscription?', 'No.'],
      ['Are they full songs?', 'Some are and some are short previews. It depends on where the song comes from, because we only use licensed sources.'],
      ['Can we talk over the music?', 'Yes. You are in a voice or video room the whole time.']] },
  { url: 'social-app-india', name: 'Social app from India', title: 'Social App from India with No Feed | PLAGPARTY',
    desc: 'PLAGPARTY is a social app made in India without a feed or follower counts: just calls, games, music and chat with the friends you already have. Free.',
    eyebrow: 'Made in India', h1: 'A social app from India<br />with <span class="hl">no feed.</span>',
    lead: 'Most social apps are for watching other people. PLAGPARTY is a hangout app for doing things with your own friends: online adda, without the scrolling.',
    body: sec('What is different', 'Less feed. More friends.', cards([
      ['Nothing to scroll', 'No endless timeline, no reels and no follower counts. When the party ends, you are done.'],
      ['Only people you know', 'You add friends and you invite them. Rooms are private.'],
      ['Speaks like you', 'Plag Guy, the AI friend, talks in Hindi, English and Hinglish, by text or voice, and sends you back to your real friends.']]))
      + sec('For college friends', 'When everybody has moved to a different city.', cards([
      ['Friday night', 'Open a <a href="/party-rooms">party room</a> and play <a href="/werewolf">Werewolf</a> till someone confesses.'],
      ['Before exams', 'Share a <a href="/whiteboard">whiteboard</a> and solve papers together.'],
      ['Any boring evening', 'Dosto ke saath online games: pick one of 70+ <a href="/duo-games">two player games</a>.']])),
    faq: [['Who makes PLAGPARTY?', 'Team Pioneers, a small team in India.'],
      ['Who is it for?', 'Adults: it is 18+ at launch.'],
      ['Does it sell my data?', 'No. Read more on the <a href="/safety">safety page</a>.'],
      ['Is it on the Play Store?', 'Not yet. You <a href="/download">download the signed APK</a> from this site.']] },
];

const links = (now) => PAGES.filter((p) => p.url !== now).map((p) => `<a href="/${p.url}">${p.name}</a>`).join(' · ');
for (const p of PAGES) {
  const url = `${SITE}/${p.url}`, [label, to] = p.action ?? ['Open the Web App', APP], plain = (s) => s.replace(/<[^>]*>/g, '').replace(/&amp;/g, '&');
  const ld = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'WebPage', '@id': url, url, name: p.title, description: p.desc, inLanguage: 'en-IN', isPartOf: { '@id': SITE + '/#site' }, about: { '@id': SITE + '/#app' } },
    { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'PLAGPARTY', item: SITE + '/' }, { '@type': 'ListItem', position: 2, name: p.name, item: url }] },
    { '@type': 'FAQPage', mainEntity: p.faq.map(([q, a]) => ({ '@type': 'Question', name: plain(q), acceptedAnswer: { '@type': 'Answer', text: plain(a) } })) }] };
  const main = `<main>
<section class="hero-pg wrap">
  <p class="eyebrow">${p.eyebrow}</p>
  <h1>${p.h1}</h1>
  <p class="lead">${p.lead}</p>
  <div style="margin-top:34px;display:flex;flex-wrap:wrap;gap:12px;justify-content:center">
    <a class="btn-pg btn-dark" href="${to}">${label}</a>
    <a class="btn-pg btn-glass" href="${APK}" download>Download for Android</a>
  </div>
</section>
${p.body}
${sec('Questions', 'Good to know.', cards(p.faq))}
${p.credit ? `<p class="wrap meta">${p.credit}</p>` : ''}
</main>`;
  const og = (s, k, v) => s.replace(new RegExp(`(<meta (?:property|name)="${k}" content=")[^"]*`), (_, a) => a + esc(v));
  let html = frame.replace(/<title>.*<\/title>/, `<title>${esc(p.title)}</title>`).replace(/<link rel="canonical"[^>]*>/, `<link rel="canonical" href="${url}" />`)
    .replace(/<main>[\s\S]*<\/main>/, () => main).replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/, () => `<script type="application/ld+json">${JSON.stringify(ld)}</script>`)
    .replace(/<script>\s*\/\* The pool[\s\S]*?<\/script>\n/, '').replace(/<script>\s*\/\* Liquid-glass download[\s\S]*?<\/script>\n/, '')
    .replace(/<p class="more-pg">.*?<\/p>/, `<p class="more-pg">${links(p.url)}</p>`);
  for (const [k, v] of [['description', p.desc], ['og:title', p.title], ['og:description', p.desc], ['og:url', url]]) html = og(html, k, v);
  writeFileSync(p.url + '.html', html);
}
const day = new Date().toISOString().slice(0, 10);
writeFileSync('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
  <url><loc>${SITE}/</loc><lastmod>${day}</lastmod><image:image><image:loc>${SITE}/assets/og-image.png</image:loc></image:image></url>
${['download', ...PAGES.map((p) => p.url), 'safety'].map((u) => `  <url><loc>${SITE}/${u}</loc><lastmod>${day}</lastmod></url>`).join('\n')}
</urlset>
`);
console.log(PAGES.map((p) => `${p.url}: title ${p.title.length}, description ${p.desc.length}`).join('\n'), '\ngames', listed.length);
