function calculate()
{
  let m1=Number(document.getElementById("mark1").value.trim());
  let m2=Number(document.getElementById("mark2").value.trim());
  let m3=Number(document.getElementById("mark3").value.trim());
  let m4=Number(document.getElementById("mark4").value.trim());
  let m5=Number(document.getElementById("mark5").value.trim());

      let total=m1+m2+m3+m4+m5;
      let avg=total/5;
      if (avg>=80 )
      {
        grade="Grade A";
      }
      else if (avg>=60 && avg<80){
        grade="Grade B";
      }
      else if (avg<60&& avg>=40)
      {
        grade="Grade C"
      }
      else if (avg>=35)
      {
        grade="Grade D"
      }
      else{
        grade="Fail"
      }
    
    document.getElementById("result").innerHTML=
    "the total is : "+total+"<br>"+"the average is:"+avg.toFixed(2)+"<br>"+
    "The Grade is : "+grade;
    

}