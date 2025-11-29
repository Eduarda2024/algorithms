function multiplesOf3Or5(number) {
  let soma = 0;
  for(let i = number -1; i >= 3; i--){
    if(i % 3 == 0 || i % 5 == 0){
      soma = soma + i;
    }
  }

  return soma;
}

multiplesOf3Or5(1000);