function confrimEnding(str, target) {
    if(str.slice(str.length - target.length) === target){
        return true;
    }
    else{
        return false;
    }
}
console.log(confrimEnding("Bastian", "n"));
console.log(confrimEnding("Congratulation", "on"));
console.log(confrimEnding("Open sesame", "same"));