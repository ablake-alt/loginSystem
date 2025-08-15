//let signIn = document.getElementById("signIn");
//let signOut = document.getElementById("signOut");
//let name = document.getElementById("name");
//input.value;
//let name1 = name.value;
const tableId = "table";
const filename = "My Drive/signInCont.gdoc";
function buttonSignOut(){
  saveTableDataToFile(tableId,filename);
  addValue1();
}
function buttonSignIn(){
  saveTableDataToFile(tableId,filename);
  addValue();
}
function saveTableDataToFile(tableId,filename) {
  const table = document.getElementById(tableId);
  if (!table) {
    console.error("Table not found.");
    return;
  }

  let csv = [];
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
  const table = document.getElementById("table");
  const tbody = document.querySelector("tbody");
  const row = tbody.insertRow();//table.insertRow();
  const th = row.insertCell();//document.createElement("th");//row.insertCell(0);
  const th1 = row.insertCell();//document.createElement("th");//row.insertCell(1);
  //let th2 = row.insertCell(2);
  const th2 = row.insertCell();//document.createElement("th");//row.insertCell(2);
  //th.addContext(name1);
  th.textContent = name;
  const timeStamp = new Date();
  const time = timeStamp.toLocaleTimeString();
  th1.textContent = time;
  name = "";
}


function addValue1(){
  const name = document.getElementById("name").value;
  const table = document.getElementById("table");
  const tbody = document.querySelector("tbody");
  const row = //table.insertRow();
      tbody.insertRow();
  //let th = row.insertCell(0);
  const th = row.insertCell();//document.createElement("th");
  const th1 = row.insertCell();//document.createElement("th");//row.insertCell(1);
  //let th2 = row.insertCell(2);
  const th2 = row.insertCell();//document.createElement("th");//row.insertCell(2);
  //th.addContext(name1);
  th.textContent = name;
  const timeStamp = new Date();
  const time = timeStamp.toLocaleTimeString();
  th2.textContent = time;
  //row.appendChild(th);
  //row.appendChild(th1);
  //row.appendChild(th2);
  //1.textContent(timeStamp);
  name = "";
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

function load(){
  //default;
  //break;
  //return;
}

/*async function checkUsernameExists(usernameToCheck) {
  const publishedDocURL = 'My_files/Linux_files/aFile';

  try {
    const response = await fetch(publishedDocURL);
    if (!response.ok) {
      console.error('Error fetching Google Doc:', response.status);
      return false; // Or handle the error appropriately
    }
    const docText = await response.text();
    const usernames = docText.split('\n').map(line => line.trim()).filter(line => line !== ''); // Split by lines, trim whitespace, remove empty lines

    return usernames.includes(usernameToCheck);
  } catch (error) {
    console.error('Error:', error);
    return false;
  }
}
*/
// Example usage:
function checkUsernameExists(){
  const validUsername = ['credential'];
const usernameToCheck = document.getElementById("name").value;
  function checkLogin(){
    if(validUsername.includes(usernameToCheck)){
/*      alert("Login match!");*/ window.location.href="https://codepen.io/Andrew-Blake-5/full/azbpJGR";
    } else {
      alert("No match found.");
    }
  }
  checkLogin();
}

/*const usernameToCheck = document.getElementById("name").value;
checkUsernameExists(usernameToCheck)
  .then(exists => {
    if (exists) {
      console.log(`Username "${usernameToCheck}" found.`);
      // Proceed with login (again, this is insecure)
    } else {
      console.log(`Username "${usernameToCheck}" not found.`);
      // Display login error
    }
  });
*/
//function checkUsernameExists(usernameToCheck)