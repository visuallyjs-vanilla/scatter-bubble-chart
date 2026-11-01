import '@visuallyjs/browser-ui/css/visuallyjs.css';
import './scatter-bubble-chart.css';
import { AreaChart, LineChart, BarChart, ColumnChart, ScatterChart, BubbleChart } from '@visuallyjs/browser-ui';
import { charts } from './examples';
const constructors = { AreaChart, LineChart, BarChart, ColumnChart, ScatterChart, BubbleChart };
const root = document.querySelector<HTMLElement>('#app')!;
root.className = 'vjs-scatter-bubble-chart ';
for (const example of charts as any[]) {
    const card = document.createElement('section');
    card.className = 'vjs-chart-example';
    const header = document.createElement('div');
    header.className = 'vjs-chart-header';
    const title = document.createElement('div');
    title.className = 'vjs-chart-example-title';
    title.textContent = example.desc;
    header.append(title);
    card.append(header);
    if (example.comments) {
        const comments = document.createElement('div');
        comments.className = 'vjs-chart-example-comments';
        comments.textContent = example.comments;
        card.append(comments);
    }
    const container = document.createElement('div');
    container.className = 'vjs-chart-example-container';
    card.append(container);
    root.append(card);
    const Chart = constructors[example.kind as keyof typeof constructors];
    new Chart(container, example.options);
}
function showCode(options: unknown) {
    const backdrop = document.createElement('div');
    backdrop.className = 'code-backdrop';
    const dialog = document.createElement('section');
    dialog.className = 'code-dialog';
    dialog.setAttribute('role', 'dialog');
    dialog.setAttribute('aria-label', 'Chart Options');
    const title = document.createElement('h3');
    title.textContent = 'Chart Options';
    const close = document.createElement('button');
    close.textContent = '×';
    close.setAttribute('aria-label', 'Close');
    close.className = 'close-code';
    const copy = document.createElement('button');
    copy.textContent = 'Copy';
    copy.className = 'copy-code';
    const pre = document.createElement('pre');
    const code = document.createElement('code');
    const json = JSON.stringify(options, null, 2);
    code.innerHTML = json.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/("(?:\\.|[^"\\])*"\s*:|"(?:\\.|[^"\\])*"|\btrue\b|\bfalse\b|\bnull\b|-?\d+(?:\.\d+)?)/g, token => '<span class="code-' + (token.endsWith(':') ? 'key' : token.startsWith('"') ? 'string' : /true|false|null/.test(token) ? 'boolean' : 'number') + '">' + token + '</span>');
    pre.append(code);
    dialog.append(close, copy, title, pre);
    backdrop.append(dialog);
    document.body.append(backdrop);
    const dismiss = () => { backdrop.remove(); document.removeEventListener('keydown', escape); };
    const escape = (e: KeyboardEvent) => { if (e.key === 'Escape')
        dismiss(); };
    close.addEventListener('click', dismiss);
    backdrop.addEventListener('click', dismiss);
    dialog.addEventListener('click', e => e.stopPropagation());
    document.addEventListener('keydown', escape);
    copy.addEventListener('click', () => navigator.clipboard.writeText(json).then(() => { copy.textContent = 'Copied!'; setTimeout(() => copy.textContent = 'Copy', 2000); }));
    close.focus();
}
