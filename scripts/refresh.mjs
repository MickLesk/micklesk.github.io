import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
import assert from 'node:assert/strict';

let html = readFileSync('index.html', 'utf8');
const cards = [...html.matchAll(/<div class="cards">([\s\S]*?)<\/div><\/section>/g)];
const repos = cards.flatMap(group => [...group[1].matchAll(/<a href="https:\/\/github.com\/([\w.-]+)\/([\w.-]+)">/g)]);
assert.equal(repos.length, 6, 'Review the selected repositories before refreshing');

const fields = repos.map(([,owner,name],i) =>
  'repo'+i+': repository(owner:"'+owner+'", name:"'+name+'"){ stargazerCount forkCount }'
);
const query = '{ user(login:"MickLesk"){ contributionsCollection { contributionCalendar { weeks { contributionDays { date contributionCount } } } } } '+fields.join(' ')+' }';
const response = execFileSync('gh', ['api','graphql','-f','query='+query], {encoding:'utf8'});
const {data,errors} = JSON.parse(response);
assert(!errors, JSON.stringify(errors));

const weeks = data.user.contributionsCollection.contributionCalendar.weeks.slice(-53);
const days = weeks.flatMap(w => w.contributionDays);
const start = days[0].date;
const counts = days.map(d => d.contributionCount);
const valid = n => Number.isSafeInteger(n) && n >= 0;
assert(days.length >= 365 && days.length <= 371 && counts.every(valid));
assert.equal(new Date(start).getUTCDay(),0);
days.forEach((day,i) => assert.equal(Date.parse(day.date),Date.parse(start)+86400000*i));
const end = new Date(days.at(-1).date);
assert(Math.abs(Date.now()-end.getTime()) < 2*86400000,'Stale calendar');

const compact = n => n < 1000 ? String(n) : Number((n/1000).toFixed(1))+'k';
for (const [i,[anchor]] of repos.entries()) {
  const {stargazerCount, forkCount} = data['repo'+i];
  assert(valid(stargazerCount) && valid(forkCount));
  const pos = html.indexOf('<div class="meta">',html.indexOf(anchor));
  const last = html.indexOf('</div></a>',pos);
  assert(pos >= 0 && last > pos);
  const meta = html.slice(pos,last);
  const marker = '<svg><use href="#star"/></svg>';
  assert(meta.includes(marker));
  html = html.slice(0,pos)+meta.split(marker)[0]+marker+compact(stargazerCount)+
    '<svg><use href="#fork"/></svg>'+compact(forkCount)+html.slice(last);
}
const total = counts.reduce((sum,n) => sum+n,0);
const format = lang => end.toLocaleDateString(lang,{dateStyle:'medium',timeZone:'UTC'});
html = html.replace(/<strong id="total">[^<]*<\/strong>/,'<strong id="total">'+total.toLocaleString('en-US')+'</strong>')
  .replace(/<footer><span [^>]+>[^<]+<\/span>/,'<footer><span data-de="GitHub-Daten vom '+format('de-DE')+'">GitHub data as of '+format('en-US')+'</span>');
assert(html.includes('GitHub data as of '+format('en-US')));
writeFileSync('activity.js','const activity = '+JSON.stringify({start,counts})+';\n');
writeFileSync('index.html',html);
console.log(repos.length+' repositories, '+days.length+' days, '+total+' contributions through '+days.at(-1).date);
