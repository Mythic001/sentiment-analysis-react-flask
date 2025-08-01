from flask import Flask, request, jsonify
from flask_cors import CORS
import pickle

# Init app
app = Flask(__name__)
CORS(app)

# Load saved model and vectorizer
model = pickle.load(open('model.pkl', 'rb'))
vectorizer = pickle.load(open('vectorizer.pkl', 'rb'))

@app.route('/predict', methods=['POST'])
def predict():
    data = request.get_json()
    text = data.get('text', '')
    vec = vectorizer.transform([text])
    prediction = model.predict(vec)
    return jsonify({'sentiment': prediction[0]})

if __name__ == '__main__':
    app.run(debug=True)