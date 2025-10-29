// challange 2
let count={}
let arr=[3,5,5,5,1,7,7,7]
for(let num of arr){
    count[num]=(count[num] || 0)+1;
}
for(let num in count){
    if(count[num] %2 !==0){
        console.log(num);
    }
}

