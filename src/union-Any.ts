//========== UNION ====================

let apiResponse : number | string  = "1M";

let apiRequestStatus : 'pending' | 'success' | 'error' = 'pending';

apiRequestStatus = 'success'

// apiRequestStatus = 'done'

let airLineSeats : "aisle" | "window" | "middle" ;

airLineSeats= "aisle"

// ============ ANY =====================

const arr = [10,12,14,16,18,20]

let getNumber:string|undefined|any;

for (let pp of arr){
    if(pp === 28){

        getNumber=pp;
        break;

    }
    getNumber="80";
}

console.log(getNumber)