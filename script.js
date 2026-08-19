function calculateBMI() {

    const height = document.getElementById("height").value;
    const weight = document.getElementById("weight").value;
    const bmi = weight/((height/100)**2);
    document.getElementById("result").innerText = 
    "your BMI is: "+ bmi.toFixed(1);
}
