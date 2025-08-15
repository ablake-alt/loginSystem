//let signIn = document.getElementById("signIn");
//let signOut = document.getElementById("signOut");
//let name = document.getElementById("name");
//input.value;
//let name1 = name.value;
const tableId = "table";
const filename = "My Drive/rideRequest.gdoc";
function buttonSignOut(){
 addValue1(); saveTableDataToFile(tableId,filename);
  
  const name3 = document.getElementById("name");
  name3.value = '';
 const button = document.getElementById("signOut"); button.addEventListener('click', function() {
  name3.value = ''; 
});
  //looking for how
}
function buttonSignIn(){
 
  addValue();saveTableDataToFile(tableId,filename);
  const name3 = 
        document.getElementById("name");
 const date1 = document.getElementById("date");
  const destination1 = docment.getElementById("destination");
  const phone1 = document.getElementById("phone#");
  const button = document.getElementById("signIn"); button.addEventListener('click', function() {
  name3.value = '';
  date1.value = '';
  destination1.value = '';
  phone1.value = '';
});
 
                          }
function saveTableDataToFile(tableId,filename) {
  const table = document.getElementById("table");
  if (!table) {
    console.error("Table not found.");
    return;
  }

  let csv = [];//[];
  const rows = table.querySelectorAll("tr");

  for (const row of rows) {
    const rowData = [];
    const cells = row.querySelectorAll("th, td"); // Handle both headers and data cells

    for (const cell of cells) {
      // Clean up cell data (remove commas, quotes, newlines, etc.)
      let cellText = cell.innerText.replace(/,/g, "").replace(/"/g, '""').replace(/\r?\n|\r/g, " ");
      rowData.push('"' + cellText + '"'); // Enclose in quotes to handle commas and newlines
    }
    csv.push(rowData.join(","));
  }

  const csvString = csv.join("\n");
  const blob = new Blob([csvString], { type: "text/csv;charset=utf-8;" });

  if (navigator.msSaveBlob) {
    // IE 10+
    navigator.msSaveBlob(blob, filename);
  } else {
    const link = document.createElement("a");
    if (link.download !== undefined) {
      // Browsers that support HTML5 download attribute
      const url = URL.createObjectURL(blob);
      link.setAttribute("href", url);
      link.setAttribute("download", filename);
      link.style.visibility = "hidden";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } else {
      // Browsers that don't support HTML5 download attribute
      const csvContent = "data:text/csv;charset=utf-8," + encodeURIComponent(csvString);
      window.open(csvContent);
    }
  }
}

// Example usage:
// saveTableDataToFile("myTable", "table_data.csv");
function addValue(){
  const name = document.getElementById("name").value;
  const destination = document.getElementById("destination").value;
  const phone = document.getElementById("phone#").value;
  const date = document.getElementById("date").value;
  const pVisit = document.getElementById("personVisiting").value;
  const table = document.getElementById("table");
  const tbody = document.querySelector("tbody");
  const row = //table.insertRow();
      //tbody.insertRow();
        table.insertRow();
  //let th = row.insertCell(0);
  const th = row.insertCell();//document.createElement("th");
  const th1 = row.insertCell();//document.createElement("th");//row.insertCell(1);
  //let th2 = row.insertCell(2);
  const th2 = row.insertCell();//document.createElement("th");//row.insertCell(2);
  //th.addContext(name1);
  const th3 = row.insertCell();
  const th4 = row.insertCell();
  const th5 = row.insertCell();
  //th.textContent = name;
  th.textContent = date;
  const timeStamp = new Date();
  const time = timeStamp.toLocaleTimeString();
  th2.textContent = destination;
  th1.textContent = name;
  //th3.textContent = destination;
  th3.textContent = phone;
  //th4.textContent = phone;
  th5.textContent = pVisit;
  //row.appendChild(th);
  //row.appendChild(th1);
  //row.appendChild(th2);
  //1.textContent(timeStamp);
  //name = "";
}


function addValue1(){
  const name = document.getElementById("name").value;
  const destination = document.getElementById("destination").value;
  const phone = document.getElementById("phone#").value;
  const date = document.getElementById("date").value;
  const table = document.getElementById("table");
  const tbody = document.querySelector("tbody");
  const row = //table.insertRow();
      //tbody.insertRow();
        table.insertRow();
  //let th = row.insertCell(0);
  const th = row.insertCell();//document.createElement("th");
  const th1 = row.insertCell();//document.createElement("th");//row.insertCell(1);
  //let th2 = row.insertCell(2);
  const th2 = row.insertCell();//document.createElement("th");//row.insertCell(2);
  //th.addContext(name1);
  const th3 = row.insertCell();
  const th4 = row.insertCell();
  const th5 = row.insertCell();
  //th.textContent = name;
  th.textContent = date;
  const timeStamp = new Date();
  const time = timeStamp.toLocaleTimeString();
  th4.textContent = time;
  th1.textContent = name;
  //th3.textContent = destination;
  th3.textContent = destination;
  //th4.textContent = phone;
  th5.textContent = phone;
  //row.appendChild(th);
  //row.appendChild(th1);
  //row.appendChild(th2);
  //1.textContent(timeStamp);
  //name = "";
}


//function submit(){
//  const element = //document.getElementById("table")//;
//  const stream = //element.createWriteSteam("page.c//sv");
  //delete comment only
  //comment out mistake
  //return to code 
  //write.stream("")
 // stream.write(element.parseConte//nt(););
//  stream.close();
//}