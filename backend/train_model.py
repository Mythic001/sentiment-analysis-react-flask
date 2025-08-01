from sklearn.model_selection import train_test_split
from sklearn.feature_extraction.text import CountVectorizer
from sklearn.naive_bayes import MultinomialNB
import pandas as pd
import pickle

# Sample dataset
data =[]
with open('train.ft.txt','r',encoding="utf-8") as file:
    for i,line in enumerate(file):
        label,text = line.strip().split(' ',1)
        label = 'positive' if label == '__label__2' else 'negative'
        data.append((text,label))
        if i>9999:
            break


# Load into DataFrame
df = pd.DataFrame(data,columns=['text','label'])

X_train, X_test, y_train, y_test = train_test_split(df['text'], df['label'], test_size=0.2,random_state=42)


# Vectorization
vectorizer = CountVectorizer(stop_words="english", max_features=5000)
X_train_vec = vectorizer.fit_transform(X_train)


# Train model
model = MultinomialNB()
model.fit(X_train_vec, y_train)

# Save model and vectorizer
pickle.dump(model, open('model.pkl', 'wb'))
pickle.dump(vectorizer, open('vectorizer.pkl', 'wb'))

print("Model and vectorizer saved successfully.")