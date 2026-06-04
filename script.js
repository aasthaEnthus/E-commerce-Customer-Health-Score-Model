// ============================================
// CUSTOMER DATASET
// ============================================

const customers = [
{
    name: "Alice Johnson",
    orders: 42,
    revenue: 68000,
    daysSincePurchase: 4,
    satisfaction: 94
},
{
    name: "Michael Chen",
    orders: 31,
    revenue: 52000,
    daysSincePurchase: 11,
    satisfaction: 90
},
{
    name: "Sarah Davis",
    orders: 24,
    revenue: 41000,
    daysSincePurchase: 23,
    satisfaction: 82
},
{
    name: "Daniel Wilson",
    orders: 8,
    revenue: 12000,
    daysSincePurchase: 75,
    satisfaction: 65
},
{
    name: "Emma Brown",
    orders: 17,
    revenue: 24000,
    daysSincePurchase: 38,
    satisfaction: 79
},
{
    name: "Chris Martin",
    orders: 4,
    revenue: 6000,
    daysSincePurchase: 140,
    satisfaction: 55
},
{
    name: "Sophia Garcia",
    orders: 51,
    revenue: 84000,
    daysSincePurchase: 2,
    satisfaction: 97
},
{
    name: "Liam Anderson",
    orders: 27,
    revenue: 39000,
    daysSincePurchase: 14,
    satisfaction: 88
},
{
    name: "Olivia Taylor",
    orders: 18,
    revenue: 21000,
    daysSincePurchase: 49,
    satisfaction: 76
},
{
    name: "Noah Moore",
    orders: 6,
    revenue: 7000,
    daysSincePurchase: 125,
    satisfaction: 59
},
{
    name: "Isabella Thomas",
    orders: 37,
    revenue: 58000,
    daysSincePurchase: 7,
    satisfaction: 91
},
{
    name: "James White",
    orders: 12,
    revenue: 15000,
    daysSincePurchase: 66,
    satisfaction: 70
},
{
    name: "Mia Harris",
    orders: 43,
    revenue: 72000,
    daysSincePurchase: 5,
    satisfaction: 95
},
{
    name: "Benjamin Lewis",
    orders: 9,
    revenue: 9000,
    daysSincePurchase: 95,
    satisfaction: 61
},
{
    name: "Charlotte Walker",
    orders: 34,
    revenue: 47000,
    daysSincePurchase: 18,
    satisfaction: 87
}
];

// ============================================
// HEALTH SCORE CALCULATIONS
// ============================================

function calculateFrequencyScore(orders){

    return Math.min(
        Math.round((orders / 50) * 100),
        100
    );
}

function calculateRevenueScore(revenue){

    return Math.min(
        Math.round((revenue / 85000) * 100),
        100
    );
}

function calculateRecencyScore(days){

    const score = 100 - (days / 180) * 100;

    return Math.max(
        Math.round(score),
        0
    );
}

function calculateSatisfactionScore(score){

    return score;
}

function calculateHealthScore(customer){

    const frequency =
        calculateFrequencyScore(
            customer.orders
        );

    const revenue =
        calculateRevenueScore(
            customer.revenue
        );

    const recency =
        calculateRecencyScore(
            customer.daysSincePurchase
        );

    const satisfaction =
        calculateSatisfactionScore(
            customer.satisfaction
        );

    const healthScore =

        frequency * 0.4 +
        revenue * 0.3 +
        recency * 0.2 +
        satisfaction * 0.1;

    return Math.round(healthScore);
}

// ============================================
// CUSTOMER STATUS
// ============================================

function getCustomerStatus(score){

    if(score >= 80){

        return "Healthy";
    }

    if(score >= 50){

        return "Neutral";
    }

    return "At Risk";
}

// ============================================
// FORMATTER
// ============================================

function formatCurrency(amount){

    return "₹" +
    amount.toLocaleString("en-IN");
}

// ============================================
// KPI CALCULATIONS
// ============================================

function calculateKPIs(){

    const totalCustomers =
        customers.length;

    let totalRevenue = 0;
    let totalScore = 0;

    let healthy = 0;
    let neutral = 0;
    let risk = 0;

    customers.forEach(customer => {

        const score =
            calculateHealthScore(customer);

        totalRevenue += customer.revenue;

        totalScore += score;

        const status =
            getCustomerStatus(score);

        if(status === "Healthy"){

            healthy++;
        }
        else if(status === "Neutral"){

            neutral++;
        }
        else{

            risk++;
        }
    });

    document.getElementById(
        "totalCustomers"
    ).textContent = totalCustomers;

    document.getElementById(
        "avgScore"
    ).textContent =
    Math.round(
        totalScore / totalCustomers
    );

    document.getElementById(
        "monthlyRevenue"
    ).textContent =
    formatCurrency(totalRevenue);

    document.getElementById(
        "retentionRate"
    ).textContent =
    Math.round(
        (healthy / totalCustomers) * 100
    ) + "%";

    document.getElementById(
        "healthyCount"
    ).textContent =
    healthy;

    document.getElementById(
        "neutralCount"
    ).textContent =
    neutral;

    document.getElementById(
        "riskCount"
    ).textContent =
    risk;
}

// ============================================
// CUSTOMER TABLE
// ============================================

function renderCustomerTable(data){

    const table =
    document.getElementById(
        "customerTable"
    );

    table.innerHTML = "";

    data.forEach(customer => {

        const score =
        calculateHealthScore(customer);

        const status =
        getCustomerStatus(score);

        const row =
        document.createElement("tr");

        let badgeClass = "";

        if(status === "Healthy"){

            badgeClass =
            "status-healthy";
        }
        else if(status === "Neutral"){

            badgeClass =
            "status-neutral";
        }
        else{

            badgeClass =
            "status-risk";
        }

        row.innerHTML = `

        <td>${customer.name}</td>

        <td>${customer.orders}</td>

        <td>${formatCurrency(customer.revenue)}</td>

        <td>${customer.daysSincePurchase} days</td>

        <td>${score}</td>

        <td>

            <span class="status ${badgeClass}">
                ${status}
            </span>

        </td>

        `;

        table.appendChild(row);
    });
}

// ============================================
// TOP CUSTOMERS
// ============================================

function renderTopCustomers(){

    const container =
    document.getElementById(
        "topCustomerContainer"
    );

    container.innerHTML = "";

    const sortedCustomers =
    [...customers].sort((a,b) =>

        calculateHealthScore(b)
        -
        calculateHealthScore(a)

    );

    const topFive =
    sortedCustomers.slice(0,5);

    topFive.forEach(customer => {

        const score =
        calculateHealthScore(customer);

        const card =
        document.createElement("div");

        card.classList.add(
            "customer-card"
        );

        card.innerHTML = `

        <h3>${customer.name}</h3>

        <p>
        Health Score:
        <strong>${score}</strong>
        </p>

        <p>
        Revenue:
        <strong>
        ${formatCurrency(customer.revenue)}
        </strong>
        </p>

        <p>
        Orders:
        <strong>${customer.orders}</strong>
        </p>

        `;

        container.appendChild(card);
    });
}

// ============================================
// RISK CUSTOMERS
// ============================================

function renderRiskCustomers(){

    const container =
    document.getElementById(
        "riskCustomerContainer"
    );

    container.innerHTML = "";

    const riskCustomers =
    customers.filter(customer =>

        getCustomerStatus(
            calculateHealthScore(customer)
        ) === "At Risk"

    );

    riskCustomers.forEach(customer => {

        const card =
        document.createElement("div");

        card.classList.add(
            "customer-card"
        );

        card.innerHTML = `

        <h3>${customer.name}</h3>

        <p>
        Revenue:
        ${formatCurrency(customer.revenue)}
        </p>

        <p>
        Last Purchase:
        ${customer.daysSincePurchase} days ago
        </p>

        <p>
        Satisfaction:
        ${customer.satisfaction}%
        </p>

        `;

        container.appendChild(card);
    });
}

// ============================================
// INSIGHTS ENGINE
// ============================================

function generateInsights(){

    const box =
    document.getElementById(
        "insightBox"
    );

    box.innerHTML = "";

    const totalRevenue =
    customers.reduce(

        (sum,customer) =>

        sum + customer.revenue,

        0

    );

    const avgRevenue =
    Math.round(
        totalRevenue /
        customers.length
    );

    const healthyCustomers =
    customers.filter(customer =>

        getCustomerStatus(
            calculateHealthScore(customer)
        ) === "Healthy"

    ).length;

    const riskCustomers =
    customers.filter(customer =>

        getCustomerStatus(
            calculateHealthScore(customer)
        ) === "At Risk"

    ).length;

    const insights = [

        {
            title:
            "Average Revenue",

            text:
            formatCurrency(avgRevenue)
        },

        {
            title:
            "Healthy Customers",

            text:
            healthyCustomers +
            " customers are performing strongly."
        },

        {
            title:
            "At-Risk Customers",

            text:
            riskCustomers +
            " customers need intervention."
        },

        {
            title:
            "Retention Outlook",

            text:
            riskCustomers < healthyCustomers
            ?
            "Positive growth outlook."
            :
            "Retention campaigns recommended."
        }

    ];

    insights.forEach(item => {

        const card =
        document.createElement("div");

        card.classList.add(
            "insight-card"
        );

        card.innerHTML = `

        <h3>${item.title}</h3>

        <p>${item.text}</p>

        `;

        box.appendChild(card);
    });
}

// ============================================
// HEALTH DISTRIBUTION CHART
// ============================================

function createHealthChart(){

    let healthy = 0;
    let neutral = 0;
    let risk = 0;

    customers.forEach(customer => {

        const status =
        getCustomerStatus(
            calculateHealthScore(customer)
        );

        if(status === "Healthy")
            healthy++;

        else if(status === "Neutral")
            neutral++;

        else
            risk++;
    });

    const ctx =
    document.getElementById(
        "healthChart"
    );

    new Chart(ctx,{

        type:"doughnut",

        data:{

            labels:[
                "Healthy",
                "Neutral",
                "At Risk"
            ],

            datasets:[{

                data:[
                    healthy,
                    neutral,
                    risk
                ],

                backgroundColor:[
                    "#34a853",
                    "#fbbc04",
                    "#ea4335"
                ]
            }]
        }
    });
}

// ============================================
// REVENUE CHART
// ============================================

function createRevenueChart(){

    const ctx =
    document.getElementById(
        "revenueChart"
    );

    new Chart(ctx,{

        type:"bar",

        data:{

            labels:

            customers.map(
                c => c.name
            ),

            datasets:[{

                label:
                "Revenue",

                data:

                customers.map(
                    c => c.revenue
                ),

                backgroundColor:
                "#1a73e8"
            }]
        },

        options:{

            responsive:true,

            plugins:{

                legend:{

                    display:false
                }
            }
        }
    });
}

// ============================================
// SEARCH + FILTER
// ============================================

function setupFilters(){

    const searchInput =
    document.getElementById(
        "searchInput"
    );

    const statusFilter =
    document.getElementById(
        "statusFilter"
    );

    function applyFilters(){

        const searchText =
        searchInput.value
        .toLowerCase();

        const selectedStatus =
        statusFilter.value;

        const filtered =
        customers.filter(customer => {

            const matchesName =

            customer.name
            .toLowerCase()
            .includes(searchText);

            const matchesStatus =

            selectedStatus === "All"

            ||

            getCustomerStatus(
                calculateHealthScore(
                    customer
                )
            )

            ===

            selectedStatus;

            return (
                matchesName
                &&
                matchesStatus
            );
        });

        renderCustomerTable(
            filtered
        );
    }

    searchInput.addEventListener(
        "input",
        applyFilters
    );

    statusFilter.addEventListener(
        "change",
        applyFilters
    );
}

// ============================================
// INITIALIZE DASHBOARD
// ============================================

function initializeDashboard(){

    calculateKPIs();

    renderCustomerTable(
        customers
    );

    renderTopCustomers();

    renderRiskCustomers();

    generateInsights();

    createHealthChart();

    createRevenueChart();

    setupFilters();
}

initializeDashboard();
