
# THRESHOLDFIT - LOGISTICS CAPACITY OPTIMIZER

import time


# 1. Feasibility Check
def can_ship(weights, days, capacity):
    used_days = 1
    current_load = 0

    for weight in weights:
        if weight > capacity:
            return False

        if current_load + weight <= capacity:
            current_load += weight
        else:
            used_days += 1
            current_load = weight

        if used_days > days:
            return False

    return True


# 2. Linear Search
def linear_search(weights, days):
    low = max(weights)
    high = sum(weights)
    checks = 0

    for capacity in range(low, high + 1):
        checks += 1

        if can_ship(weights, days, capacity):
            return capacity, checks


# 3. Binary Search
def binary_search(weights, days):
    low = max(weights)
    high = sum(weights)
    checks = 0

    while low < high:
        mid = (low + high) // 2
        checks += 1

        if can_ship(weights, days, mid):
            high = mid
        else:
            low = mid + 1

    return low, checks


# 4. Compare Both Algorithms
def calculate_results(weights, days):

    # Linear Search
    start = time.perf_counter()
    linear_answer, linear_checks = linear_search(weights, days)
    linear_time = time.perf_counter() - start

    # Binary Search
    start = time.perf_counter()
    binary_answer, binary_checks = binary_search(weights, days)
    binary_time = time.perf_counter() - start

    # Return Results
    return {
        "minimum_capacity": binary_answer,

        "linear": {
            "capacity": linear_answer,
            "checks": linear_checks,
            "time": linear_time
        },

        "binary": {
            "capacity": binary_answer,
            "checks": binary_checks,
            "time": binary_time
        },

        "answers_match": linear_answer == binary_answer
    }
