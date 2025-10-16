function isJumping(n) {
  const numbers = String(n)

  for (let i = 1; i < numbers.length; i++) {
    if (numbers[i] - numbers[i - 1] > 1 || numbers[i] - numbers[i - 1] < - 1 || numbers[i] - numbers[i -1] === 0) {
      return 'NOT JUMPING'
    }
  }

  return 'JUMPING'
}

//Test cases
// single digit number
console.log(isJumping(9)); // 'JUMPING'

// 7 and 9 differ by 2 instead of 1
console.log(isJumping(79)); // 'NOT JUMPING'

// difference between same digits is 0
console.log(isJumping(7889)); // 'NOT JUMPING'

// all adjacent digits differ by 1
console.log(isJumping(23454)); // 'JUMPING'
