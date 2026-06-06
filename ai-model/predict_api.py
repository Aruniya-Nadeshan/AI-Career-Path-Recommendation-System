import sys
import json
import joblib

model = joblib.load("model.pkl")

input_data = json.loads(sys.argv[1])

sample = [[
    input_data["python"],
    input_data["java"],
    input_data["webDevelopment"],
    input_data["machineLearning"],
    input_data["networking"],
    input_data["uiux"],
    input_data["dataAnalysis"],
    input_data["problemSolving"],
    input_data["cloudComputing"]
]]

prediction = model.predict(sample)

print(prediction[0])