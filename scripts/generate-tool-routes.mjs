// Checked in so the Jekyll build needs no custom plugin: calculator route stubs and Intl date patterns.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
const locales = JSON.parse(execFileSync('ruby', ['-ryaml', '-rjson', '-e', 'puts YAML.load_file("_data/locales.yml").to_json'], { encoding: 'utf8' }));
const routes = ['anniversary-calculator', 'days-until-calculator'];
const check = process.argv.includes('--check');
function save(path, content) {
  if (check) { if (readFileSync(path, 'utf8') !== content) throw new Error(`Regenerate ${path}`); }
  else { mkdirSync(path.slice(0,path.lastIndexOf('/')) || '.',{recursive:true}); writeFileSync(path,content); }
}
const formats = {};
for (const locale of locales) {
  const prefix = locale.folder ? `/${locale.folder}` : '';
  for (const key of routes) {
    const route = `${prefix}/${key}/`;
    const path = locale.code === 'en' ? `${key}.html` : `${route.slice(1)}index.html`;
    save(path, `---\nlayout: ${key}\nlocale: ${locale.code}\nlocalized: true\ncanonical_key: ${key}\npermalink: ${route}\nstylesheet: /assets/${key}.css\n---\n`);
  }
  // The full weekday, day, month and year pattern that _includes/tool-date.html renders.
  const formatter = new Intl.DateTimeFormat(locale.html_lang,{weekday:'long',year:'numeric',month:'long',day:'numeric',calendar:'gregory',timeZone:'UTC'});
  const part=(date,type)=>formatter.formatToParts(date).find(p=>p.type===type)?.value ?? '';
  const full={pattern:formatter.formatToParts(new Date('2026-01-15T00:00:00Z')).map(p=>p.type==='literal'?p.value:`{${p.type}}`).join(''),
    months:Array.from({length:12},(_,i)=>part(new Date(Date.UTC(2026,i,15)),'month')),
    weekdays:Array.from({length:7},(_,i)=>part(new Date(Date.UTC(2026,0,4+i)),'weekday')),
    days:Array.from({length:31},(_,i)=>part(new Date(Date.UTC(2026,0,i+1)),'day')),
    years:Object.fromEntries(Array.from({length:102},(_,i)=>[2020+i,part(new Date(Date.UTC(2020+i,0,15)),'year')]))};
  formats[locale.code]={full};
}
save('_data/tool_formats.json',JSON.stringify(formats,null,2)+'\n');
console.log(`${check?'Checked':'Generated'} ${locales.length * routes.length} tool routes and localized date formats.`);
