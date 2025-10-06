let customers = []; // Array to store customer data

function calculateBill(name, id, type, units, payment) {
  let bill = 0;

  // Calculate based on slabs
  if (type === "house") {
    if (units <= 10) bill = units * 5;
    else if (units <= 100) bill = (10*5) + (units-10)*10;
    else if (units <= 200) bill = (10*5) + (90*10) + (units-100)*30;
    else bill = (10*5) + (90*10) + (100*30) + (units-200)*80;
  } 
  else if (type === "commercial") {
    if (units <= 10) bill = units * 10;
    else if (units <= 100) bill = (10*10) + (units-10)*20;
    else if (units <= 200) bill = (10*10) + (90*20) + (units-100)*60;
    else bill = (10*10) + (90*20) + (100*60) + (units-200)*100;
  }

  let finalBill = bill;

  // Payment Mode charges
  if (payment === "netbanking") {
    finalBill += bill * 0.02; // 2% tax
  } else if (payment === "credit") {
    finalBill += bill * 0.035; // 3.5% charges
  }

  return {
    name,
    id,
    type,
    units,
    payment,
    bill: bill.toFixed(2),
    finalBill: finalBill.toFixed(2)
  };
}

function addCustomer() {
  const name = document.getElementById("name").value;
  const id = document.getElementById("id").value;
  const type = document.getElementById("type").value;
  let units = parseInt(document.getElementById("units").value);
  const payment = document.getElementById("payment").value;

  const customer = calculateBill(name, id, type, units, payment);
  customers.push(customer);

  // Show latest customer bill
  document.getElementById("result").style.display = "block";
  document.getElementById("result").innerHTML = 
    `Customer Name: ${customer.name} <br>
     Customer ID: ${customer.id} <br>
     Connection Type: ${customer.type.toUpperCase()} <br>
     Units Consumed: ${customer.units} <br>
     Payment Mode: ${customer.payment === "netbanking" ? "Net Banking" : "Credit Card"} <br>
     <hr>
     <strong>Base Bill: ₹${customer.bill}</strong><br>
     <strong>Final Bill (with charges): ₹${customer.finalBill}</strong>`;

  // Show all customers' bills
  let allHtml = "<h3>All Customers</h3>";
  customers.forEach((c, idx) => {
    allHtml += `<div>
      <strong>Label: C${101+idx}</strong><br>
      Name: ${c.name} | ID: ${c.id} | Type: ${c.type} | Units: ${c.units} | Payment: ${c.payment} <br>
      Base Bill: ₹${c.bill} | Final Bill: ₹${c.finalBill}
      <hr>
    </div>`;
  });
  document.getElementById("allResults").innerHTML = allHtml;
}