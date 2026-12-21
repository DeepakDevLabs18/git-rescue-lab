// Run with node test.mjs. Each case uses its own temporary Git repository.
import {mkdtempSync,writeFileSync,readFileSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {execFileSync} from 'node:child_process';
import assert from 'node:assert/strict';
const script=readFileSync(new URL('index.html',import.meta.url),'utf8').split('<script>')[1].split('</script>')[0];
new Function(script); // Check syntax of the whole app.
const labs=new Function(script.split('const names=')[0]+';return labs')();
const env=Object.fromEntries(Object.entries(process.env).filter(([name])=>!name.startsWith('GIT_')));
Object.assign(env,{GIT_CONFIG_NOSYSTEM:'1',GIT_CONFIG_GLOBAL:process.platform==='win32'?'NUL':'/dev/null',GIT_AUTHOR_NAME:'Lab',GIT_COMMITTER_NAME:'Lab',GIT_AUTHOR_EMAIL:'lab@example.invalid',GIT_COMMITTER_EMAIL:'lab@example.invalid'});
let total=0;
for(const [label,,,start,choices,answer] of labs){
 assert.equal(choices[answer][0],['git reset --soft HEAD~1','git restore --staged app.js','git revert --no-edit HEAD','git stash push','git stash apply','git cherry-pick side'][labs.findIndex(x=>x[0]===label)]);
 for(const [cmd,expected] of choices){
 const cwd=mkdtempSync(join(tmpdir(),'git-rescue-'));
 try{
 const git=(...args)=>execFileSync('git',args,{cwd,env,encoding:'utf8',stdio:['ignore','pipe','pipe']}).trim();
 const write=(file,body)=>writeFileSync(join(cwd,file),body+'\n');
 const commit=(name)=>{git('add','.');git('commit','-qm',name);return git('rev-parse','HEAD')};
 // Distinct timestamps let Git distinguish a replayed D with the same parent.
 env.GIT_COMMITTER_DATE='2025-01-01T12:00:00Z';
 env.GIT_AUTHOR_DATE=env.GIT_COMMITTER_DATE;
 const ids={};
 git('init','-q','-b','main');
 write('app.js','one');ids[commit('A')]='A';
 write('checkout','typo');ids[commit('B')]='B';
 write('app.js','two');ids[commit('C')]='C';
 if(label==='Transfer'){
 git('switch','-qc','side');write('prototype','draft');ids[commit('D')]='D';
 write('checkout','fixed');ids[commit('E')]='E';git('switch','-q','main');
 }
 if(start[1]||start[2]||start[3])write('app.js','three');
 if(start[1])git('add','app.js');
 if(start[3])git('stash','push');
 function check(snapshot){
 const history=git('log','--reverse','--format=%H %s').split('\n').map(line=>{
 const [hash,subject]=line.split(' ');return ids[hash]||{Revert:'R',E:'F',D:'G'}[subject];
 }).join('');
 assert.equal(git('branch','--show-current'),'main');
 assert.deepEqual([history,git('diff','--cached','--name-only'),git('diff','--name-only'),git('stash','list').split('\n').filter(Boolean).length],snapshot,cmd);
 }
 check(start);env.GIT_COMMITTER_DATE="2025-01-02T12:00:00Z";git(...cmd.split(' ').slice(1));check(expected);
 if(label==='Transfer'&&cmd===choices[answer][0]){
 assert.equal(git('show','HEAD:checkout'),'fixed');assert(!git('ls-files').includes('prototype'));
 }
 if(label==='Shared'&&cmd===choices[answer][0])assert.equal(git('show','HEAD:app.js'),'one');
 console.log('PASS',cmd);total++;
 }finally{rmSync(cwd,{recursive:true,force:true})}
 }
}
assert.equal(total,18);
