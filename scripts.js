const cart = [
    {name: "Arroz", price: 25},
    {name: "Carne", price: 40},
    {name: "Feijão", price: 15},
    {name: "Macarrão", price: 35},
    {name: "Leite", price: 10}, 
    {name: "Frango", price: 50},
    {name: "Ovos", price: 15},
    {name: "Queijo", price: 30},
    {name: "Banana", price: 5},
    {name: "Abacaxi", price: 20},
    {name: "Laranja", price: 15},
    {name: "Limão", price: 10},
    {name: "Melancia", price: 50},
    {name: "Pera", price: 30},
    {name: "Uva", price: 20},   
] 

let finalValue = 0;
let totalWithoutDiscount = 0;
let totalDiscount = 0;

function calculateDiscount(price, discount) {
    const result = (price * discount) / 100;
    return result;
}

cart.forEach(value => {

    totalWithoutDiscount += value.price;
    
    if (value.price > 30) {
        const discount = calculateDiscount(value.price, 10);
        finalValue += value.price - discount;

        totalDiscount += discount;

    } else {
        finalValue += value.price;
    }
});


console.log(`O valor total é: R$ ${totalWithoutDiscount.toFixed(2)}
O valor com desconto é: R$ ${finalValue.toFixed(2)}
O total economizado foi de: R$ ${totalDiscount.toFixed(2)}`);
