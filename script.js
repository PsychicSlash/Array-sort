let my_favTeachers = ["Mahfuz Sir" , "Rony Sir" , "Arif Sir" , "Mokhles Sir" , "Siraj Sir" , "Kamrul Sir" , "Taufiq Sir" , "Bayezid Sir"];
document.getElementById("array1").textContent = my_favTeachers.sort();

let my_numbers = [6, 9 , 4, 2, 0];
document.getElementById("array2").textContent = my_numbers;
function ascending(){
    let sort_a = my_numbers.sort(function(a,b){return a-b});
    document.getElementById("sorted").innerHTML = sort_a;

}
function descending (){
    let sort_d = my_numbers.sort(function(a,b){return b-a});
    document.getElementById("sorted").innerHTML = sort_d;

}
// back in 2015 arrow function was introduced
let func = (a) => (a+10);
let map_array = my_numbers.map(func);
document.getElementById("map").innerHTML = map_array;