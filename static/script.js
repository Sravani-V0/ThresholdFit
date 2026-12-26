
// ======================================
// THRESHOLDFIT
// Smart Logistics Capacity Optimizer
// ======================================

let comparisonChart = null;
let timeChart = null;

async function optimize() {

    const weightsInput = document.getElementById("weights").value;
    const daysInput = document.getElementById("days").value;
    const resultDiv = document.getElementById("result");

    // 1. Input validation
    if (weightsInput.trim() === "" || daysInput.trim() === "") {
        resultDiv.innerHTML = "<p>Please enter all required values.</p>";
        return;
    }

    const weightValues = weightsInput.split(",");

    if (weightValues.some(w => w.trim() === "")) {
        resultDiv.innerHTML = "<p>Please enter valid parcel weights.</p>";
        return;
    }

    const weights = weightValues.map(w => Number(w.trim()));
    const days = Number(daysInput);

    if (weights.some(w => !Number.isSafeInteger(w) || w <= 0)) {
        resultDiv.innerHTML = "<p>Parcel weights must be positive whole numbers.</p>";
        return;
    }

    if (!Number.isSafeInteger(days) || days <= 0) {
        resultDiv.innerHTML = "<p>Enter valid delivery days.</p>";
        return;
    }

    if (days > weights.length) {
        resultDiv.innerHTML =
            "<p>Delivery days cannot exceed the number of parcels.</p>";
        return;
    }

    resultDiv.innerHTML = "<h3>Calculating capacity...</h3>";

    try {

        // 2. Connect to Flask backend
        const response = await fetch("/calculate", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                weights: weights,
                days: days
            })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Calculation failed");
        }

        // 3. Convert seconds into milliseconds
        const linearTime = data.linear.time * 1000;
        const binaryTime = data.binary.time * 1000;

        // 4. Display results
        resultDiv.innerHTML = `

            <div class="result-card">

                <h2>Minimum Truck Capacity</h2>
                <h1>${data.minimum_capacity} kg</h1>

                <hr>

                <h3>Linear Search</h3>
                <p>Capacity: ${data.linear.capacity} kg</p>
                <p>Feasibility Checks: ${data.linear.checks}</p>
                <p>Execution Time: ${data.linear.time.toFixed(8)} seconds</p>

                <hr>

                <h3>Binary Search</h3>
                <p>Capacity: ${data.binary.capacity} kg</p>
                <p>Feasibility Checks: ${data.binary.checks}</p>
                <p>Execution Time: ${data.binary.time.toFixed(8)} seconds</p>

                <hr>

                <h3>1. Feasibility Checks Comparison</h3>
                <canvas id="comparisonChart"></canvas>

                <hr>

                <h3>2. Execution Time Comparison</h3>
                <canvas id="timeChart"></canvas>

                <hr>

                <h3>Final Result</h3>
                <p>
                    <strong>Both answers match:</strong>
                    ${data.answers_match ? "Yes" : "No"}
                </p>

            </div>
        `;

        // 5. Destroy previous charts
        if (comparisonChart) {
            comparisonChart.destroy();
        }

        if (timeChart) {
            timeChart.destroy();
        }

        // 6. First graph: Feasibility checks
        const checkContext = document
            .getElementById("comparisonChart")
            .getContext("2d");

        comparisonChart = new Chart(checkContext, {
            type: "bar",

            data: {
                labels: ["Linear Search", "Binary Search"],

                datasets: [{
                    label: "Feasibility Checks",
                    data: [
                        data.linear.checks,
                        data.binary.checks
                    ],
                    backgroundColor: ["#2563eb", "#16a34a"],
                    borderRadius: 8
                }]
            },

            options: {
                responsive: true,
                plugins: {
                    title: {
                        display: true,
                        text: "Algorithm Efficiency Comparison"
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: {
                            precision: 0
                        },
                        title: {
                            display: true,
                            text: "Number of Checks"
                        }
                    }
                }
            }
        });

        // 7. Second graph: Execution time
        const timeContext = document
            .getElementById("timeChart")
            .getContext("2d");

        timeChart = new Chart(timeContext, {
            type: "bar",

            data: {
                labels: ["Linear Search", "Binary Search"],

                datasets: [{
                    label: "Execution Time (milliseconds)",

                    data: [
                        linearTime,
                        binaryTime
                    ],

                    backgroundColor: ["#f59e0b", "#0d9488"],
                    borderRadius: 8
                }]
            },

            options: {
                responsive: true,

                plugins: {
                    title: {
                        display: true,
                        text: "Execution Time Comparison"
                    }
                },

                scales: {
                    y: {
                        beginAtZero: true,
                        title: {
                            display: true,
                            text: "Time (milliseconds)"
                        }
                    }
                }
            }
        });

    } catch (error) {

        resultDiv.innerHTML =
            "<p>Error: " + error.message + "</p>";

    }
}
