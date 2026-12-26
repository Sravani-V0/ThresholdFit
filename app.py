
from flask import Flask, render_template, request, jsonify
from main import calculate_results

app = Flask(__name__)


# Home Page
@app.route("/")
def home():
    return render_template("index.html")


# Calculate Minimum Shipping Capacity
@app.route("/calculate", methods=["POST"])
def calculate():
    try:
        data = request.get_json()

        weights = data.get("weights")
        days = int(data.get("days"))

        if not weights or days <= 0:
            return jsonify({"error": "Please enter valid weights and days."}), 400

        weights = [int(weight) for weight in weights]

        if any(weight <= 0 for weight in weights):
            return jsonify({"error": "Weights must be positive numbers."}), 400

        if days > len(weights):
            return jsonify({"error": "Days cannot exceed the number of packages."}), 400

        results = calculate_results(weights, days)

        return jsonify(results)

    except (TypeError, ValueError):
        return jsonify({"error": "Please enter valid numeric values."}), 400

    except Exception as e:
        return jsonify({"error": str(e)}), 500


# Run Flask Application
if __name__ == "__main__":
    print("=================================")
    print(" THRESHOLDFIT BACKEND STARTED")
    print("=================================")

    app.run(debug=True)
