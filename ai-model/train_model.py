import pandas as pd
from sklearn.tree import DecisionTreeClassifier
import joblib

# 1. Load the dataset
data = pd.read_csv("careers.csv")

# 2. Separate features (X) and target/labels (y)
X = data.drop("career", axis=1)
y = data["career"]

# 3. Initialize the Decision Tree Classifier
model = DecisionTreeClassifier(
    max_depth=5,
    random_state=42
)

# 4. Train on 100% of the dataset for the final deployment version
# This ensures every single career in your CSV file is mapped to the tree!
model.fit(X, y)

print("========================================")
print("       MODEL TRAINING REPORT            ")
print("========================================")
print(f"Total Training Samples: {len(data)}")
print(f"Target Career Classes Mapped: {len(y.unique())}")
print("Potential Interview Talking Point: Small data limits train-test splits.")
print("========================================")

# 5. Save the final model binary
joblib.dump(model, "model.pkl")
print("Model Saved Successfully as 'model.pkl'!")