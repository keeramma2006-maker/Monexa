let balance = 0;
let totalIncome = 0;
let totalExpense = 0;

function addTransaction() {

    const reason = document.getElementById("reason").value.trim();
    const amount = Number(document.getElementById("amount").value);
    const type = document.getElementById("type").value;

    if (reason === "" || amount <= 0) {
        alert("Please enter valid details.");
        return;
    }

    addNewTransaction(reason, amount, type);

    document.getElementById("reason").value = "";
    document.getElementById("amount").value = "";
}

function addNewTransaction(reason, amount, type) {

    if(type==="income"){
        balance += amount;
        totalIncome += amount;
    }
    else{
        balance -= amount;
        totalExpense += amount;
    }

    updateDashboard();

    const now = new Date();

    const months=[
        "January","February","March","April","May","June",
        "July","August","September","October","November","December"
    ];

    const monthYear=months[now.getMonth()]+" "+now.getFullYear();

    let monthSection=document.getElementById(monthYear);

    if(!monthSection){

        monthSection=document.createElement("div");

        monthSection.id=monthYear;

        monthSection.innerHTML=`
            <h3 class="month-heading">${monthYear}</h3>
            <ul class="month-list"></ul>
        `;

        document.getElementById("history").prepend(monthSection);

    }

    const li=document.createElement("li");

    li.className="transaction "+type;

    li.dataset.amount=amount;
    li.dataset.type=type;

    const date=now.toLocaleDateString("en-IN",{
        day:"2-digit",
        month:"short",
        year:"numeric"
    });

    const time=now.toLocaleTimeString("en-IN",{
        hour:"2-digit",
        minute:"2-digit"
    });

    const sign=type==="income"?"+":"-";

    li.innerHTML=`

    <div class="left">

        <span class="reason">${reason}</span>

        <span class="datetime">${date} • ${time}</span>

    </div>

    <div class="right">

        <span class="amount">${sign} ₹${amount.toLocaleString("en-IN")}</span>

        <div class="buttons">

            <button class="edit-btn" onclick="editTransaction(this)">✏️</button>

            <button class="delete-btn" onclick="deleteTransaction(this)">🗑️</button>

        </div>

    </div>

    `;

    monthSection.querySelector(".month-list").prepend(li);

}

function updateDashboard(){

    document.getElementById("balance").innerHTML="₹"+balance.toLocaleString("en-IN");

    document.getElementById("income").innerHTML="₹"+totalIncome.toLocaleString("en-IN");

    document.getElementById("expense").innerHTML="₹"+totalExpense.toLocaleString("en-IN");

}

function deleteTransaction(button){

    const li=button.closest(".transaction");

    const amount=Number(li.dataset.amount);

    const type=li.dataset.type;

    if(type==="income"){
        balance-=amount;
        totalIncome-=amount;
    }
    else{
        balance+=amount;
        totalExpense-=amount;
    }

    updateDashboard();

    const monthList=li.parentElement;

    li.remove();

    if(monthList.children.length===0){
        monthList.parentElement.remove();
    }

}

function editTransaction(button){

    const li=button.closest(".transaction");

    const amount=Number(li.dataset.amount);

    const type=li.dataset.type;

    const reason=li.querySelector(".reason").innerText;

    if(type==="income"){
        balance-=amount;
        totalIncome-=amount;
    }
    else{
        balance+=amount;
        totalExpense-=amount;
    }

    updateDashboard();

    document.getElementById("reason").value=reason;

    document.getElementById("amount").value=amount;

    document.getElementById("type").value=type;

    const monthList=li.parentElement;

    li.remove();

    if(monthList.children.length===0){
        monthList.parentElement.remove();
    }

}
