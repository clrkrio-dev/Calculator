let isOn = false;

function turnOn(){
    isOn = true;
    document.getElementById("display").value = "";
}

function turnOff(){
    isOn = false;
    document.getElementById("display").value = "";
}

function append(value){
    if(isOn){
        document.getElementById("display").value += value;
    }
}


function calculate(){
    if(isOn){
        try{
            let result = eval(document.getElementById("display").value);
            document.getElementById("display").value = result;
        }
        catch{
            document.getElementById("display").value = "Error";
        }
    }
}