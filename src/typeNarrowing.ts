// Type Narrowing meand intially we never know which of data is coming but base of data coming we return the response okay with some restriction 

function getChai(kind : string | number){
    if(typeof kind==="string"){
        return `Making ${kind} Chai...`
    }
    return `Chai order: ${kind} `
}


function serverChai(msg ? :string){

    if(msg){
       return `Serving ${msg}`;

    }
    return `Serving default Ginger Tea default`
}

function orderChai(size:'small' | "medium" |"large"|number){
    if(size === "small"){
        "small size hai ginger"

    }
    if(size==='medium'|| size==="large"){

        `your chai is ${size}`
    }
    return `chai order is ${size}`
}


// Now see below we have same method in two class

class kulhadChai{

    serve(){
        return `severving Kulhad chai`
    }
}
class cuttingChai{

    serve(){
        return `severving cutting  chai`
    }
}

function serve(chai : kulhadChai| cuttingChai){
    if(chai instanceof kulhadChai){
        return chai.serve();
    }
}


// Now build own types
type ChaiOder={
    type:string
    sugar:number
}

function isChaiOder(obj:any):obj is ChaiOder{
    return (
        typeof obj==="object" && 
        obj !== null && 
        typeof obj.type === "string" 
        && typeof obj.type === "number" 
    )
}

function serveOrder(item:ChaiOder|string){

    if(isChaiOder(item)){
        return `Serving ${item.type} chai with ${item.sugar} sugar` 
    }
    return `Serving custom chai: ${item}`
}


// Let create new type

type MasalaChai={
    type:"masala";
    spiceLevel:number
}
type GingerChai={
    type:"ginder",
    spiceLevel:number,
}
type ElachiChai={
    type:'elachi';
    spiceLevel:number
}

type chaiHoMayBe = MasalaChai|GingerChai|ElachiChai;

function CustomerOderChai(imVariable:chaiHoMayBe){

    switch (imVariable.type){

        case "masala" :
            return 'I am masla bhai';
            break;

        case "elachi":
            return "I am elachi Tea";
            break;
        
        case "ginder":
            return "I am ginder Tea"
            break;

        default : 
        return "out of stock due wrong order"
    }
}


// eg of array let intially we dont knwo why dataype is coming on array 

function arrayCheck(arr:unknown):arr is string[]{
    return (
         false
    )
}