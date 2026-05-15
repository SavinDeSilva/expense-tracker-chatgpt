
const STORAGE_KEY = "advanced_expense_tracker_data";
const memoryFallback = {};

function readWindowNameStore(){

try{

if(typeof window === "undefined" || !window.name) return {};

const parsed = JSON.parse(window.name);

return parsed && typeof parsed === "object" ? parsed : {};

}catch(error){

return {};

}

}

function writeWindowNameStore(store){

try{

if(typeof window === "undefined") return;

window.name = JSON.stringify(store);

}catch(error){

memoryFallback.__windowName__ = JSON.stringify(store);

}

}

function getStorage(){

try{

const testKey = "__storage_test__";

localStorage.setItem(testKey, "1");
localStorage.removeItem(testKey);

return localStorage;

}catch(error){

return {
getItem(key){
const windowStore = readWindowNameStore();

return windowStore[key] ?? memoryFallback[key] ?? null;
},
setItem(key, value){
const windowStore = readWindowNameStore();

windowStore[key] = String(value);

writeWindowNameStore(windowStore);

memoryFallback[key] = String(value);
},
removeItem(key){
const windowStore = readWindowNameStore();

delete windowStore[key];

writeWindowNameStore(windowStore);

delete memoryFallback[key];
}
};

}

}

function saveTransactions(data){

const storage = getStorage();

try{

storage.setItem(
STORAGE_KEY,
JSON.stringify(data)
);

console.log(`storage: saved ${Array.isArray(data) ? data.length : 0} transactions`);

}catch(error){

memoryFallback[STORAGE_KEY] = JSON.stringify(data);

writeWindowNameStore({
...readWindowNameStore(),
[STORAGE_KEY]: JSON.stringify(data)
});

console.error("Unable to save transactions", error);

}

}

function loadTransactions(){

const storage = getStorage();

try{

const data = storage.getItem(STORAGE_KEY);

if(!data) return [];

const parsed = JSON.parse(data);

if(!Array.isArray(parsed)) return [];

const cleaned = parsed.filter(transaction => transaction && typeof transaction === "object")
.map(transaction => ({
...transaction,
amount: Number(transaction.amount) || 0,
date: transaction.date || new Date().toISOString()
}));

console.log(`storage: loaded ${cleaned.length} transactions`);

return cleaned;

}catch(error){

console.error("Invalid LocalStorage Data", error);

return [];

}

}
