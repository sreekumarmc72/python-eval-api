import requests
import json

# Your Python code that expects user input
python_code = '''
# Define GST slab values
gst_slab = (5, 12, 18, 28)

# Ask user for input
user_input = int(input("Enter GST slab percentage to check: "))

# Check if the value is present in the tuple
if user_input in gst_slab:
    print(f"{user_input}% is a valid GST slab")
else:
    print(f"{user_input}% is not a valid GST slab")
'''

# Define the input (GST slab percentage to check)
inputs = ["18"]

# Send the request
payload = {
    "code": python_code,
    "inputs": inputs
}

response = requests.post('http://localhost:3000/api/run-interactive-python',
                        json=payload,
                        headers={'Content-Type': 'application/json'})

print(response.json())