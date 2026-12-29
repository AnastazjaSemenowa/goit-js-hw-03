'use strict';

function checkForSpam(message) {
       const lowerCaseMessage = message.toLowerCase();
         return lowerCaseMessage.includes("spam") || lowerCaseMessage.includes("sale");
    }


console.log(checkForSpam("Latest technology news")); // false
console.log(checkForSpam("JavaScript weekly newsletter")); // false
console.log(checkForSpam("Get best sale offers now!")); // true
console.log(checkForSpam("Amazing SalE, only tonight!")); // true
console.log(checkForSpam("Trust me, this is not a spam message")); // true
console.log(checkForSpam("Get rid of sPaM emails. Our book in on sale!")); // true
console.log(checkForSpam("[SPAM] How to earn fast money?")); // true




function getElementWidth(content, padding, border) {
    const totalWidth = content + padding * 2 + border * 2;
    return totalWidth;
}

console.log(getElementWidth(50, 8, 4)); // 74
console.log(getElementWidth(60, 12, 8.5)); // 101
console.log(getElementWidth(200, 0, 0)); // 200
