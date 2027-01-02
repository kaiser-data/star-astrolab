import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink } from 'lucide-react';
import { MARKS, ago, day, mood, num } from './model';

// Engraved marks, like the ones on an astrolabe: one line weight, brass on night.
const DRAWING = {
  first: <><path d="M12 3l2.2 6.8L21 12l-6.8 2.2L12 21l-2.2-6.8L3 12l6.8-2.2z" /><path d="M6.5 6.5l2 2M17.5 6.5l-2 2M6.5 17.5l2-2M17.5 17.5l-2-2" /></>,
  sun: <><circle cx="12" cy="12" r="4.2" /><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1" /></>,
  gem: <><path d="M12 3l7 9-7 9-7-9z" /><path d="M5 12h14M12 3l-2.6 9L12 21l2.6-9z" /></>,
  ever: <><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="5.6" /><path d="M12 3v3.4M12 17.6V21M3 12h3.4M17.6 12H21" /><circle cx="12" cy="12" r=".8" /></>,
  hands: <><circle cx="12" cy="4.6" r="1.8" /><circle cx="18.4" cy="8.3" r="1.8" /><circle cx="18.4" cy="15.7" r="1.8" /><circle cx="12" cy="19.4" r="1.8" /><circle cx="5.6" cy="15.7" r="1.8" /><circle cx="5.6" cy="8.3" r="1.8" /></>,
};
const PLACE = ['First pick', 'Second pick', 'Third pick'];
const count = (n) => Number(n ?? 0).toLocaleString('en-US');
const some = (n) => (n == null ? 'not known' : count(n));

function StarRow({ star, sub, side, onOpen }) {
  return (
    <li><button type="button" onClick={() => onOpen({ kind: 'repo', i: star.i })}>
      <b>{star.short}</b><span>{side ?? num(star.node.stars)}</span>{sub && <small>{sub}</small>}
    </button></li>
  );
}

const Facts = ({ rows }) => (
  <dl className="am-facts">{rows.map(([k, v, hint]) => <div key={k} title={hint}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
);

function whyRelated({ topics, people }) {
  if (topics.length) return `both about ${topics.slice(0, 2).join(' and ')}`;
  if (people) return people === 1 ? 'one person works on both' : `${people} people work on both`;
  return '';
}

export function RepoHead({ star, detailed, titleRef }) {
  const [owner, name] = star.name.split('/');
  return (
    <>
      <p className="am-owner">{owner}</p>
      <h2 ref={titleRef} tabIndex={-1}>{name}</h2>
      <p className="am-line">{star.node.description || (detailed ? 'No description on GitHub.' : `${num(star.node.stars)} stars on GitHub`)}</p>
    </>
  );
}

export function RepoBody({ star, model, onOpen }) {
  const n = star.node, jobs = model.jobsOf(star.i).slice(0, 3);
  return (
    <>
      {star.marks.length > 0 && (
        <ul className="am-marks">{star.marks.slice(0, 3).map((k) => (
          <li key={k} title={`${MARKS[k].name}: ${MARKS[k].rule}`}><svg viewBox="0 0 24 24" aria-hidden="true">{DRAWING[k]}</svg>{MARKS[k].name}</li>
        ))}</ul>
      )}
      <Facts rows={[
        ['Stars', count(n.stars)], ['Last change', ago(n.days_since_push)],
        ['Condition', mood(n.health_score)], ['Written in', n.primary_language || 'not stated'],
      ]} />
      <div className="am-actions">
        <a className="am-go" href={n.url || `https://github.com/${star.name}`} target="_blank" rel="noopener noreferrer"><ExternalLink size={17} aria-hidden />Open on GitHub</a>
        <Link className="am-also" to={`/lab?tab=compare&a=${encodeURIComponent(star.name)}`}>Compare</Link>
      </div>
      {jobs.length > 0 && <><h3>In the guides</h3><ul className="am-rows">{jobs.map(({ job, rank }) => (
        <li key={job.id}><button type="button" onClick={() => onOpen({ kind: 'job', id: job.id })}><b>{job.task}</b><span>{PLACE[rank]}</span></button></li>
      ))}</ul></>}
      {star.near.length > 0 && <><h3>Closest on the map</h3><ul className="am-rows">{star.near.slice(0, 6).map((r) => (
        <StarRow key={r.i} star={model.stars[r.i]} sub={whyRelated(r)} onOpen={onOpen} />
      ))}</ul></>}
      <details>
        <summary>All numbers</summary>
        <Facts rows={[
          ['Health score', `${n.health_score} of 100`, 'How alive a project is, not how good it is'],
          ['Life stage', n.lifecycle_stage],
          ['Commits, 90 days', count(n.commits_90d)], ['People, 90 days', some(n.unique_authors_90d)],
          ['Key people', some(n.bus_factor), 'How many would have to leave before the project stalls'], ['Age', `${Math.round(n.age_days / 36.5) / 10} years`],
          ['Open requests', some(n.open_issues), 'Open issues'], ['Solved requests', some(n.closed_issues), 'Closed issues'],
          ['Versions', some(n.releases_total), 'Releases'], ['Links on the map', count(n.degree), 'Projects that share topics or people with it'],
        ]} />
        <p className="am-note">As of {day(model.date)}. {star.marks.map((k) => `${MARKS[k].name}: ${MARKS[k].rule}.`).join(' ')}</p>
      </details>
    </>
  );
}

export const JobHead = ({ job, titleRef }) => (
  <><p className="am-owner">{job.guideTitle}</p><h2 ref={titleRef} tabIndex={-1}>{job.task}</h2></>
);

export function JobBody({ job, model, onOpen }) {
  return (
    <>
      <ul className="am-rows">{job.picks.map((p, rank) => {
        const i = p.repo && model.byName.get(p.repo.toLowerCase());
        return i != null
          ? <StarRow key={p.name} star={model.stars[i]} sub={p.why} side={PLACE[rank]} onOpen={onOpen} />
          : <li key={p.name} className="am-elsewhere"><b>{p.name}</b><span>{PLACE[rank]}</span><small>{p.why ? `${p.why}. ` : ''}Not on this map.</small></li>;
      })}</ul>
      {job.note && <p className="am-note">{job.note}</p>}
      <div className="am-actions"><Link className="am-also" to={`/lab?tab=reports&report=${job.guide}`}>Read the guide</Link></div>
    </>
  );
}

export const SetHead = ({ set, detailed, titleRef }) => (
  <><h2 ref={titleRef} tabIndex={-1}>{set.name}</h2>{detailed && <p className="am-line">{count(set.ids.length)} projects, lit up on the map. Most stars first.</p>}</>
);

export function SetBody({ set, model, onOpen }) {
  const [shown, setShown] = useState(30);
  return (
    <>
      <ul className="am-rows">{set.ids.slice(0, shown).map((i) => <StarRow key={i} star={model.stars[i]} sub={model.stars[i].node.description} onOpen={onOpen} />)}</ul>
      {shown < set.ids.length && <div className="am-actions"><button type="button" className="am-also" onClick={() => setShown((n) => n + 30)}>Show {Math.min(30, set.ids.length - shown)} more</button></div>}
    </>
  );
}
