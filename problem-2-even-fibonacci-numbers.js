function fiboEvenSum(n) {
  let a = 1;
  let b = 2;
  let soma = 0;
  while(b <= n){
   if(b % 2 == 0){
     soma = soma + b
   }
    const proximo = (b + a);
    a = b;
    b = proximo;
  }

  return soma;
}
fiboEvenSum(8);