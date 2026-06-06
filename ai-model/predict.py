import warnings
warnings.filterwarnings("ignore")  # This silences the scikit-learn feature name warning

import sys
import json
import joblib
import os

# Get the absolute path of the directory where predict.py is located
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
model_path = os.path.join(BASE_DIR, "model.pkl")

# Load the model securely using the absolute path
model = joblib.load(model_path)

# Load the incoming assessment data from Node.js
data = json.loads(sys.argv[1])

sample = [[
    data["python"],
    data["java"],
    data["webDevelopment"],
    data["machineLearning"],
    data["networking"],
    data["uiux"],
    data["dataAnalysis"],
    data["problemSolving"],
    data["cloudComputing"]
]]

prediction = model.predict(sample)

# Clean print so Node.js reads ONLY the final string output
print(str(prediction[0]).strip())