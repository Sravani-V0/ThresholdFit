# ThresholdFit – Smart Logistics Capacity Optimizer

## 1. Project Overview

ThresholdFit is a Smart Logistics Capacity Optimizer designed to improve the process of searching and identifying suitable logistics capacity options.

The project uses two searching techniques:
- Linear Search
- Binary Search

It aims to demonstrate how different searching algorithms can be applied to logistics-related data and how their performance can be compared.

## 2. Problem Statement

In logistics management, finding suitable capacity options from a collection of available records can take time. Our project explores efficient searching techniques to identify matching capacity information and improve search performance.

## 3. Project Objectives

- Develop a smart logistics capacity searching application.
- Implement Linear Search and Binary Search.
- Compare the performance of both algorithms.
- Develop a user-friendly web interface.
- Demonstrate algorithm efficiency through benchmarking.

## 4. Technologies Used

| Technology | Purpose |
|---|---|
| Python | Core programming language |
| Flask | Backend web framework |
| HTML | Webpage structure |
| CSS | Website styling |
| JavaScript | Frontend functionality |
| GitHub | Source code management |
| Render | Cloud deployment |
| Gunicorn | Python application server |

## 5. Algorithms Used

### A. Linear Search

Linear Search checks elements one by one until the required element is found or the collection ends.

Time Complexity:
- Best Case: O(1)
- Average Case: O(n)
- Worst Case: O(n)

### B. Binary Search

Binary Search repeatedly divides a sorted collection into two halves to locate the required element.

Time Complexity:
- Best Case: O(1)
- Average Case: O(log n)
- Worst Case: O(log n)

Note: Binary Search requires sorted data.

## 6. Project Architecture

The application follows a basic web application architecture:

1. User interacts with the frontend.
2. HTML, CSS and JavaScript manage the interface.
3. Flask receives and processes requests.
4. Python implements the searching logic.
5. Results are returned to the frontend for display.

## 7. Repository Structure

```text
ThresholdFit/
│
├── app.py
├── main.py
├── Procfile
├── requirements.txt
│
├── templates/
│   └── index.html
│
├── static/
│   ├── style.css
│   └── script.js
│
└── README.md
```

## 8. Installation and Execution

### Step 1: Clone the repository

```bash
git clone https://github.com/Sravani-V0/ThresholdFit.git
```

### Step 2: Open the project folder

```bash
cd ThresholdFit
```

### Step 3: Install dependencies

```bash
pip install -r requirements.txt
```

### Step 4: Run the Flask application

```bash
python app.py
```

Open the local URL displayed in your terminal, usually:

```text
http://127.0.0.1:5000/
```

## 9. Live Deployment

The application is deployed using Render.

Live Website:

https://thresholdfit.onrender.com/

GitHub Repository:

https://github.com/Sravani-V0/ThresholdFit

## 10. Testing and Benchmarking

The project should be tested using different input sizes.

Suggested test sizes:
- 100 elements
- 1,000 elements
- 10,000 elements
- 100,000 elements

Record the execution time of Linear Search and Binary Search for comparable inputs.

Actual benchmark results will be added after running and verifying the benchmark tests.

## 11. Expected Outcome

- Demonstrate the working of Linear Search.
- Demonstrate the working of Binary Search.
- Understand the difference in their time complexities.
- Compare algorithm performance using experimental results.
- Provide a working web-based demonstration.

## 12. Future Enhancements

- Improve the user interface.
- Add more searching and optimization techniques.
- Provide detailed performance charts.
- Support larger datasets.
- Improve logistics capacity analysis.

## 13. Conclusion

ThresholdFit demonstrates how searching algorithms can be applied to a logistics-related problem. By implementing and comparing Linear Search and Binary Search, the project provides an opportunity to understand algorithm efficiency and practical web application development.

---

**Project Name:** ThresholdFit – Smart Logistics Capacity Optimizer

**Repository:** https://github.com/Sravani-V0/ThresholdFit

**Deployment:** https://thresholdfit.onrender.com/
