const equipmentList = ['Laptop', 'Router', 'Projector', 'Printer', 'Scanner']
equipmentList.push('Smartphone', 'Tablet')

const removedItem = equipmentList.shift()


console.log(`removedItem: ${removedItem}`)
console.log(`Current equipmentList: ${equipmentList.join(', ')}`)
// console.log(equipmentList)
console.log(totalItems = equipmentList.length)

const finalMessage = totalItems <= 7 ? 'The lab needs more equipment' : 'The lab has enough equipment'
console.log(finalMessage)