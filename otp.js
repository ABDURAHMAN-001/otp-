function getOtp(digits){
    
    let otp = ''
    for(let i = 0 ; i < 4 ; i++){
        let num = Math.floor(Math.random() * 10)

otp += num
}
return otp
}

console.log((getOtp(4)))



