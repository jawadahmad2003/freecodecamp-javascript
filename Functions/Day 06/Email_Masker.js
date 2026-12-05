function maskEmail(email){
  const atIndex = email.indexOf("@")
  const userName = email.slice(0,atIndex)
  const domainName = email.slice(atIndex)
  const firstLetter = userName[0]
  const lastLetter = userName[userName.length - 1]
  const maskusername = firstLetter + "*".repeat(userName.length - 2) + lastLetter
  return maskusername + domainName

}
let email = "Jawad@gmail.com"
console.log(maskEmail(email))