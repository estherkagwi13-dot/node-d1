export const getTotal=(items)=>{
   let total=0
   for(const item of items){
    total +=item.price
   }
   return total
}
export const formartPrice=(amount)=>`Price ${amount}`