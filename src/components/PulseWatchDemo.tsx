import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, ChevronRight, MessageSquare, X } from 'lucide-react';
import { demoAccounts, firstAlert, readingDates, type DemoAccount } from '../data/pulseWatchDemo';
import styles from './PulseWatchDemo.module.css';

const managers = [...new Set(demoAccounts.map(account => account.manager))];
const accountManagers = [...new Set(demoAccounts.map(account => account.am))];
const months = ['Jan', 'Feb', 'Mar'];
const verdicts = ['Need help', 'No response', 'In motion', 'Set to renew', 'Wrong read'];
const everyTeam = 'Every team';

const needsAttention = (account: DemoAccount) =>
  !account.outcome && (account.verdict === 'Need help' || account.verdict === 'No response');
const latest = (account: DemoAccount) => account.pulse[account.pulse.length - 1];
const change = (account: DemoAccount) => latest(account) - account.pulse[firstAlert];
const signed = (value: number) => value > 0 ? '+' + value : String(value);
const money = (amount: number) => amount ? '$' + amount / 1000 + 'K' : '$0';

function Status({ account }: { account: DemoAccount }) {
  const label = account.outcome ?? account.verdict;
  return <span className={styles.badge} data-status={label}>{label}</span>;
}

function PulseChart({ account, compact = false }: {account: DemoAccount; compact?: boolean}) {
  const { pulse } = account;
  // Horizontal spacing follows the elapsed days between sample readings.
  const days = [0, 31, 61, 80, 92, 94, 110, 122, 128];
  const x = (index: number) => 24 + days[index] * 3.25;
  const y = (score: number) => 176 - score * 20;
  const points = pulse.map((value, i) => [x(i), y(value)].join(','));
  const bands = [
    { label: 'Healthy', high: 8, low: 6, color: '#a8d977' },
    { label: 'Watch', high: 6, low: 5, color: '#b4bfd8' },
    { label: 'At risk', high: 5, low: 3.5, color: '#ffce53' },
    { label: 'Critical', high: 3.5, low: 0, color: '#ff7259' },
  ];
  const last = pulse.length - 1;
  if (compact) {
    return (
      <svg className={styles.sparkline} viewBox="16 5 432 184" aria-hidden="true">
        <polyline points={points.join(' ')} fill="none" stroke="currentColor" strokeWidth="9" />
        <circle cx={x(firstAlert)} cy={y(pulse[firstAlert])} r="14" fill="#ff583c" />
        <circle cx={x(last)} cy={y(pulse[last])} r="15" fill="currentColor" />
      </svg>
    );
  }
  return (
    <svg className={styles.chart} viewBox="0 0 520 204" role="img"
      aria-label={'Pulse history for ' + account.name + '. ' + readingDates.map((date, i) => date + ', ' + pulse[i]).join('. ')}>
      {bands.map(band => (
        <g key={band.label} fill={band.color}>
          <rect x={x(0)} width={x(last) - x(0)} y={y(band.high)} height={y(band.low) - y(band.high)} opacity=".11" />
          <text x="449" y={y((band.high + band.low) / 2) + 4}>{band.label}</text>
        </g>
      ))}
      {[0, 2, 4, 6, 8].map(tick => <text key={tick} x="5" y={y(tick) + 4} fill="#adaeb5">{tick}</text>)}
      <path d="M24 76 H440" stroke="#abda77" strokeDasharray="4 5" />
      <line x1={x(firstAlert)} x2={x(firstAlert)} y1="16" y2="176" stroke="#ff583c" strokeDasharray="3 4" />
      <text x={x(firstAlert) + 6} y="31" fill="#ff836c">First alert</text>
      <polyline points={points.slice(0, firstAlert + 1).join(' ')} fill="none" stroke="#bbb" strokeDasharray="5 5" strokeWidth="2" />
      <polyline points={points.slice(firstAlert).join(' ')} fill="none" stroke="#efefef" strokeWidth="2.5" />
      {pulse.map((score, i) => (
        <circle key={readingDates[i]} cx={x(i)} cy={y(score)} r="3" fill={i < firstAlert ? '#161619' : '#eee'} stroke="#eee" strokeWidth="1.5">
          <title>{readingDates[i]} · {score}/8</title>
        </circle>
      ))}
      <circle cx={x(firstAlert)} cy={y(pulse[firstAlert])} r="5" fill="#ff583c" />
      <circle cx={x(last)} cy={y(pulse[last])} r="5" fill={change(account) >= 0 ? '#a8d977' : '#ff896e'} />
      {[0, 2, firstAlert, 6, last].map(i => (
        <text key={i} x={x(i)} y="195" fill="#b8b8bc" textAnchor={i === 0 ? 'start' : 'middle'}>{readingDates[i]}</text>
      ))}
    </svg>
  );
}

type Selection = { account: DemoAccount; focusActions?: boolean };

function AccountPanel({ account, focusActions, onClose }: Selection & { onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const actions = useRef<HTMLDivElement>(null);
  const [thread, setThread] = useState(false);
  const done = account.actions.filter(action => action.evidence).length;
  const delta = change(account);
  useEffect(() => {
    dialog.current?.showModal();
    if (focusActions) actions.current?.focus();
  }, [focusActions]);

  function toggleThread() {
    setThread(!thread);
    dialog.current?.scrollTo(0, 0);
  }

  return (
    <dialog ref={dialog} className={styles.drawer} data-lenis-prevent="" aria-labelledby="sample-account"
      onClose={onClose} onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
      <div className={styles.sheet}>
        <div className={styles.top}>
          <span className={styles.kicker}>Fictional data</span>
          <button type="button" className={styles.threadButton} onClick={toggleThread} aria-expanded={thread}>
            {thread ? <ArrowLeft size={15} /> : <MessageSquare size={15} />}
            {thread ? 'Back to account' : 'View Slack thread'}
          </button>
          <button type="button" aria-label="Close account" onClick={() => dialog.current?.close()}><X size={22} /></button>
        </div>
        <h4 id="sample-account">{account.name}</h4>
        <p>{account.segment} · Renewal {account.renewal} · {money(account.arr)} ARR</p>
        <div className={styles.panelActions}>
          <Status account={account} />
          <span>{account.reply ? 'Claimed by ' + account.owner : 'Unclaimed · Past 24 hours'}</span>
        </div>
        {thread ? (
          <div className={styles.thread}>
            <h5>Sample Slack thread</h5>
            <strong>Churn-Risk Alerts <small>APP · Oct 20</small></strong>
            <p>{account.name} · Pulse {account.pulse[firstAlert]}/8 · Renewal {account.renewal}</p>
            <p>{account.signal}</p>
            <ol>{account.actions.map(action => <li key={action.task}>{action.task}</li>)}</ol>
            <div className={styles.reply}>
              {account.reply ? <>
                <strong>{account.owner} <small>CSM · {account.verdict}</small></strong>
                <p>{account.reply}</p>
              </> : <p>No replies yet. The account is still unclaimed.</p>}
            </div>
          </div>
        ) : (
          <>
            <dl className={styles.fields}>
              <div><dt>On the hook</dt><dd>{account.owner} · CSM</dd></div>
              <div><dt>Manager</dt><dd>{account.manager}</dd></div>
              <div><dt>Account manager</dt><dd>{account.am}</dd></div>
              <div><dt>Product at risk</dt><dd>{account.product}</dd></div>
            </dl>
            <div className={styles.context}>
              <h5>Slack context</h5>
              <p>{account.reply ?? 'Unclaimed past the 24-hour deadline. No reply in the account thread.'}</p>
            </div>
            <div className={styles.history}>
              <h5>Pulse since the first alert</h5>
              <div className={styles.readings}>
                <div><span>At first alert</span><strong>{account.pulse[firstAlert]}<small> / 8</small></strong></div>
                <div><span>Now</span><strong>{latest(account)}<small> / 8</small></strong></div>
                <div><span>Change</span><strong data-direction={Math.sign(delta)}>{signed(delta)}</strong></div>
              </div>
              <PulseChart account={account} />
              <dl className={styles.checkpoints}>
                <div><dt>Alert</dt><dd>Oct 20</dd></div>
                <div><dt>14 days</dt><dd>{account.pulse[5]}</dd></div>
                <div><dt>30 days</dt><dd>{account.pulse[6]}</dd></div>
                <div><dt>Now</dt><dd>{latest(account)}</dd></div>
              </dl>
            </div>
            <div className={styles.recommendations} ref={actions} tabIndex={-1} role="region" aria-label={'Recommendations for ' + account.name}>
              <h5>Recommendations sent <span>{done} of {account.actions.length} completed</span></h5>
              {account.actions.map(({ task, evidence }) => (
                <div className={styles.action} key={task}>
                  <span aria-hidden="true" data-done={!!evidence}>{evidence && <Check size={13} strokeWidth={3} />}</span>
                  <div><p>{task}</p><p><b>{evidence ? 'Completed' : 'No completion recorded'}</b>{evidence && ' · ' + evidence}</p></div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </dialog>
  );
}

function Breakdown({ title, rows }: { title: string; rows: { label: string; count: number }[] }) {
  const total = rows.reduce((sum, row) => sum + row.count, 0);
  return (
    <div className={styles.breakdown}>
      <h5>{title}</h5>
      {rows.map(({ label, count }) => (
        <div key={label} data-status={label}>
          <span>{label}</span>
          <div><span style={{ width: (total ? count * 100 / total : 0) + '%' }} /></div>
          <b>{count}</b>
        </div>
      ))}
    </div>
  );
}

export default function PulseWatchDemo() {
  const [team, setTeam] = useState(everyTeam);
  const [month, setMonth] = useState('All renewals');
  const [history, setHistory] = useState(false);
  const [showAll, setShowAll] = useState(false);
  const [selected, setSelected] = useState<Selection | null>(null);
  const byTeam = (name: string) => demoAccounts.filter(account =>
    name === everyTeam || account.manager === name || account.am === name);
  const teamAccounts = byTeam(team);
  const byMonth = (name: string) => teamAccounts.filter(account =>
    name === 'All renewals' || account.renewal.startsWith(name));
  const accounts = byMonth(month);
  const open = accounts.filter(account => !account.outcome);
  const priority = open.filter(needsAttention);
  const answered = open.filter(account => account.reply).length;
  const recovered = open.filter(account => latest(account) >= 5).length;
  const arr = open.reduce((sum, account) => sum + account.arr, 0);
  const showBook = showAll || history || priority.length === 0;
  const visible = showBook ? accounts : priority;

  function selectTeam(name: string) {
    setTeam(name);
    setShowAll(false);
    setHistory(false);
  }

  function teamFilter(name: string) {
    return (
      <button type="button" key={name} aria-pressed={team === name} onClick={() => selectTeam(name)}>
        {name}<b>{byTeam(name).filter(needsAttention).length}</b>
      </button>
    );
  }

  return (
    <div className={styles.demo}>
      <div className={styles.intro}>
        <span>Interactive reconstruction · Fictional data</span>
        <button type="button" onClick={() => setSelected({ account: demoAccounts[0], focusActions: true })}>See two completed actions <ArrowRight size={15} /></button>
      </div>
      <div className={styles.board}>
        <aside className={styles.sidebar} aria-label="Dashboard views">
          <div className={styles.brand}>Pulse Watch <i /></div>
          <div className={styles.teams}>
            {teamFilter(everyTeam)}
            <div className={styles.kicker}>CSM managers</div>
            {managers.map(teamFilter)}
            <div className={styles.kicker}>By account manager</div>
            {accountManagers.map(teamFilter)}
          </div>
          <select aria-label="Filter by manager" value={team} onChange={event => selectTeam(event.target.value)}>
            <option>{everyTeam}</option>
            <optgroup label="CSM managers">{managers.map(name => <option key={name}>{name}</option>)}</optgroup>
            <optgroup label="Account managers">{accountManagers.map(name => <option key={name}>{name}</option>)}</optgroup>
          </select>
        </aside>
        <div className={styles.content}>
          <div className={styles.viewSwitch}>
            <button type="button" aria-pressed={!history} onClick={() => setHistory(false)}>Overview</button>
            <button type="button" aria-pressed={history} onClick={() => setHistory(true)}>Pulse since alert</button>
          </div>
          <h4>{team}</h4>
          <p aria-live="polite">{accounts.length} {accounts.length === 1 ? 'account' : 'accounts'} · {open.length} open · {money(arr)} open at risk</p>
          <div className={styles.months} role="group" aria-label="Renewal month">
            {['All renewals', ...months].map(name => (
              <button type="button" key={name} aria-pressed={month === name} onClick={() => setMonth(name)}>
                {name} <span>{byMonth(name).length}</span>
              </button>
            ))}
          </div>
          <dl className={styles.metrics}>
            <div><dt>Open at-risk ARR</dt><dd>{money(arr)}</dd></div>
            <div><dt>Need a person</dt><dd>{priority.length}</dd></div>
            <div><dt>Responded</dt><dd>{open.length ? Math.round(answered * 100 / open.length) + '%' : '—'}</dd></div>
            <div><dt>Now healthy</dt><dd>{recovered}</dd></div>
            <div><dt>Renewals closed</dt><dd>{accounts.length - open.length}</dd></div>
          </dl>
          <div className={styles.listHeading}>
            <h5>{history ? 'Pulse at first alert → now' : showBook ? 'All accounts' : 'Needs a person now'}</h5>
            {!history && priority.length > 0 && priority.length < accounts.length &&
              <button type="button" onClick={() => setShowAll(!showAll)}>{showAll ? 'Show priority' : 'All accounts (' + accounts.length + ')'}</button>}
          </div>
          <div className={styles.lower} data-history={history}>
            <div>
              {visible.map(account => (
                <button key={account.name} type="button" className={styles.row} data-priority={needsAttention(account)}
                  aria-haspopup="dialog" onClick={() => setSelected({ account })}>
                  <span className={styles.identity}>
                    <strong>{account.name}</strong>
                    <small>{account.owner} · {account.renewal}</small>
                  </span>
                  {history && <span data-direction={Math.sign(change(account))}><PulseChart account={account} compact /></span>}
                  <span className={styles.numbers}>
                    {history ? signed(change(account)) : money(account.arr)}
                    <small data-direction={Math.sign(change(account))}>Pulse {account.pulse[firstAlert]} → {latest(account)}</small>
                  </span>
                  <Status account={account} />
                  <ChevronRight size={15} aria-hidden="true" />
                </button>
              ))}
            </div>
            {!history && <div className={styles.charts}>
              <Breakdown title="What the verdicts say" rows={verdicts.map(label => ({ label, count: open.filter(account => account.verdict === label).length }))} />
              <Breakdown title="Renewals since the alert" rows={['Renewed', 'Churned'].map(label => ({ label, count: accounts.filter(account => account.outcome === label).length }))} />
            </div>}
          </div>
        </div>
      </div>
      {selected && <AccountPanel {...selected} onClose={() => setSelected(null)} />}
    </div>
  );
}
