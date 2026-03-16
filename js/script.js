
let calcInp = document.querySelector('#calc__inp');
let btns =document.querySelectorAll('button');

let string='';
let arr = Array.from(btns);

arr.forEach((btn)=> {
    btn.addEventListener('click', function(e){
        if(e.target.innerHTML == '='){
            string = eval (string);
            calcInp.value = string;
        }else if  (e.target.innerHTML == 'AC'){
            string = '',
            calcInp.value =string
        } else if (e.target.innerHTML == 'DEL'){
            string = string.substring(0, string.length-1);
            calcInp.value = string
        } else{
            string += e.target.innerHTML
            calcInp.value=string
        }


    })

}

)