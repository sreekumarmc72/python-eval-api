import requests
import json

# Your Python code that expects user input
python_code = '''
# Accept sales figures for six months
sales = []
for i in range(6):
    sales.append(float(input(f"Enter sales figure for month {i+1}: ")))

# Display all results in a single line
print(f"Highest: {max(sales)}, Lowest: {min(sales)}, Average: {sum(sales)/len(sales):.2f}")
'''

# Define the inputs in the order they'll be requested (6 sales figures)
inputs = ["1500.50", "2300.75", "1800.25", "2100.00", "1900.80", "2500.30"]

# Send the request
payload = {
    "code": python_code,
    "inputs": inputs
}

response = requests.post('http://localhost:3000/api/run-interactive-python',
                        json=payload,
                        headers={'Content-Type': 'application/json'})

print(response.json())