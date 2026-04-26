
    function AddValue(res){
      let input=  document.getElementById("showData")
       if (input.value === "Error") {
        input.value = "";
    }
    input.value += res;
    }

    function Result(){
    let input = document.getElementById("showData");
    let value = input.value;

    try {
        if (['+', '-', '*', '/', '%'].includes(value[0]) ||
            ['+', '-', '*', '/', '%'].includes(value.slice(-1))) {
            input.value = "Error";
            return;
        }

        input.value = eval(value);
    } catch (e) {
        input.value = "Error";
    }
}
    function Addition(val){
    let input = document.getElementById("showData");
    let lastChar = input.value.slice(-1);

    // agar last char operator hai aur naya bhi operator hai to ignore karo
    if (['+', '-', '*', '/', '%'].includes(lastChar) && 
        ['+', '-', '*', '/', '%'].includes(val)) {
        return;
    }

    input.value += val;
}
function Clear(){
    document.getElementById("showData").value=" "
}
function Delete(){
  let input=  document.getElementById("showData");
  input.value=input.value.slice(0,-1)
}
