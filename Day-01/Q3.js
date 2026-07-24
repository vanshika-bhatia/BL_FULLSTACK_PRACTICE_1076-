//Q3-> Data Types & typeof 
function getType(value){
    if(value==null) return "null";
    if(Array.isArray(value)) return "array"
    if(typeof value=="number"){
        if(Number.isNaN(value)) return "NaN"    
        if(!Number.isFinite(value)) return "Infinity";
}
return typeof value;
}

//TEST CASES
const values=[null,[],{},NaN,Infinity,"hello",42,undefined];

values.forEach(value => {
    console.log(`${String(value)} -> ${getType(value)}`);
})
