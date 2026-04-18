



function toggleDetails(idNum){

var checkbox=document.getElementById("check-"+idNum);
var details=document.getElementById("details-"+idNum);

if(checkbox.checked==true){details.style.display="table-row";}
if (checkbox.checked==false){details.style.display="none";}}

function validateandproceed(){
    const selectedcheckboxes=document.querySelectorAll('.meal-check:checked');

    if(selectedcheckboxes.length>0)
    {

const selectedmeals= Array.from(selectedcheckboxes).map(cb=>cb.value) ;
localStorage.setItem('chosenmeals',JSON.stringify(selectedmeals));
window.location.href="talp.html";}
else {
    alert("اختر واحدة على الاقل");
}
}
function validateEnglish(input)
{
    var namee=/[^a-zA-Z]/g;
    input.value=input.value.replace(namee,"");
}
      
function validateBankNumber(input){
    input.value=input .value.replace(/[^0-9]/g,'');
    if(input.value.length>6)
    {input.value=input.value.slice(0.6);}

    
}
function validatePhone(input){
    input.value=input.value.replace(/[^0-9]/g,'');
    if(input.value.length>10){
        input.value=input.value.slice(0,10);
    }
}
     function showReceipt(){
         var bankinput=document.getElementById('bank');
         if(!bankinput.checkValidity())
         {
             bankinput.reportValidity();
             return;
         }
     const savedmeals=JSON.parse(localStorage.getItem('chosenmeals'))||[];
     var totalAmount=0;

     savedmeals.forEach(meal=>{
        if(meal==="sf-001")totalAmount +=100000;
        else if(meal==="sf-002")totalAmount +=90000;
        else if(meal==="sf-003")totalAmount +=75000;
        else if(meal==="sf-004")totalAmount +=150000;
        else if(meal==="sf-005")totalAmount +=200000;
        
        
    });
const tax=totalAmount*0.10;
const finalPrice=totalAmount+tax;
document.getElementById('restotal').innerText=totalAmount.toLocaleString();
document.getElementById('restax').innerText=tax.toLocaleString();
document.getElementById('resfinal').innerText=finalPrice.toLocaleString();
document.getElementById('receiptbox').style.display="block"

}



