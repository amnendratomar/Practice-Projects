let input = document.getElementById("input-box");
let btn = document.querySelectorAll('button');

let string = "";
let arr = Array.from(btn);

arr.forEach(btn =>{
    btn.addEventListener('click',(e) =>{
        if(e.target.innerHTML == '='){
            string = eval(string);
            input.innerHTML = string;
        }

        else if(e.target.innerHTML == 'AC'){
            string = "";
            input.innerHTML = string;
        }

        else if(e.target.innerHTML == 'DEL'){
            string = string.substring(0, string.length-1)
            input.innerHTML = string;
        }
        else{
            string += e.target.innerHTML;
            input.innerHTML = string;
        }
    })
})