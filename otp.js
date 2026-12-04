function getOtp(digits){
    
    let otp = ''
    for(let i = 0 ; i < 4 ; i++){
        let num = Math.floor(Math.random() * 10)

otp += num
}
return otp
}

console.log((getOtp(4)))



function adTenNumbrs(a,b,...rest){
    let total = a + b
    for(let i = 0 ; i < rest.length ; i++){
        
        total += rest[i]
    }
    
    return total
    
    }
    
    console.log(adTenNumbrs(1,2,3,4,5,6,7,8,9,10))
    
    
    
    console.log(rest)
    