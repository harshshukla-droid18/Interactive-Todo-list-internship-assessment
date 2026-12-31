const form=document.getElementById('task-form');
const input=document.getElementById('task-input');
const list=document.getElementById('task-list');
const empty=document.getElementById('empty-state');
const total=document.getElementById('total-count');
const remaining=document.getElementById('remaining-count');
const clearButton=document.getElementById('clear-completed');
const filters=document.querySelectorAll('.filter');
let tasks=JSON.parse(localStorage.getItem('taskflow-tasks'))||[];
let currentFilter='all';
document.getElementById('today').textContent=new Date().toLocaleDateString('en-IN',{weekday:'short',day:'numeric',month:'short',year:'numeric'});
function save(){localStorage.setItem('taskflow-tasks',JSON.stringify(tasks))}
function render(){
 list.innerHTML='';
 const visible=tasks.filter(t=>currentFilter==='all'||(currentFilter==='active'&&!t.completed)||(currentFilter==='completed'&&t.completed));
 visible.forEach(task=>{
  const li=document.createElement('li');li.className='task-item'+(task.completed?' completed':'');
  const check=document.createElement('input');check.type='checkbox';check.className='task-check';check.checked=task.completed;check.setAttribute('aria-label','Mark task complete');check.addEventListener('change',()=>toggle(task.id));
  const text=document.createElement('span');text.className='task-text';text.textContent=task.text;
  const del=document.createElement('button');del.type='button';del.className='delete-btn';del.textContent='×';del.setAttribute('aria-label','Delete task');del.addEventListener('click',()=>remove(task.id));
  li.append(check,text,del);list.append(li);
 });
 empty.hidden=visible.length>0;empty.textContent=tasks.length?'No tasks in this filter.':'No tasks yet. Add your first task above.';
 total.textContent=tasks.length;remaining.textContent=tasks.filter(t=>!t.completed).length;clearButton.hidden=!tasks.some(t=>t.completed);
}
function add(text){tasks.unshift({id:Date.now(),text,completed:false});save();render()}
function toggle(id){tasks=tasks.map(t=>t.id===id?{...t,completed:!t.completed}:t);save();render()}
function remove(id){tasks=tasks.filter(t=>t.id!==id);save();render()}
form.addEventListener('submit',e=>{e.preventDefault();const value=input.value.trim();if(!value){input.focus();return}add(value);input.value='';input.focus()});
filters.forEach(btn=>btn.addEventListener('click',()=>{currentFilter=btn.dataset.filter;filters.forEach(b=>b.classList.toggle('active',b===btn));render()}));
clearButton.addEventListener('click',()=>{tasks=tasks.filter(t=>!t.completed);save();render()});
render();