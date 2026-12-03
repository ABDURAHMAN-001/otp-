function getOtp(digits){
    
    let otp = ''
    let num = Math.floor(Math.random() * 10)
    for(let i = 0 ; i < 4 ; i++){

otp += num
}
return otp
}

console.log((getOtp(4)))



