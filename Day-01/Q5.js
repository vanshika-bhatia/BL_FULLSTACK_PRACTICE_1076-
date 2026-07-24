//Q5->Type Coercion Challenge 
console.log(1 + "2" + "2");         //122 as 1 + "2" ="12" (number is converted to a string) then "12" + "2" → "122"
console.log(1 + +"2" + "2");        //32  as +"2" converts "2" to number 2 and then 1+2=3 and 3+"2"="32"
console.log(1 + -"1" + "2");        //02 as -"1" converts "1" to number 1 and make it negative so 1+(-1)=0 and +2 =2
console.log(+"1" - "1" + "2");      //02 as +"1" converts into number 1 beacuse of - operator so 1-1=0 +"2"=02
console.log("A" - "B" + "2");       //NaN2 as "A"-"B" is not valid expression its gives NaN ans NaN+"2"(string) is NaN2
console.log("A" - "B" + 2);         //NaN as "A"-"B" is not valid expression its gives NaN and NaN+2 is also inavlid 
