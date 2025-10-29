//problem flore

//challenge 1
let n=3;//etage=3
let flore=0;
let moves=0;
while (n !== flore) {
    if(flore+2<=n){
        flore+=2
    }else{
        flore=flore-1
    }
    moves++ 
}
