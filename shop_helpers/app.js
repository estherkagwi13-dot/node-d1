import products from './product.js'
import { getTotal,formartPrice } from './cart.js'
for (const product of products){
    console.log(`${product.name}: ${formartPrice(product.price)}`)
}
console.log(`Total: ${formartPrice(getTotal(products))}`)