from flask import Flask, render_template

app = Flask(__name__)


@app.route('/')
def home():
    return render_template('home.html')


@app.route('/about')
def about():
    return render_template('about.html')

bikes = [
    {
        "id": "b1",
        "name": "Coral Cruiser",
        "wheels": 2,
        "size": 26,
        "motor": "No",
        "folding": "No",
        "available": 2
    },
    {
        "id": "b2",
        "name": "Granite Road",
        "wheels": 2,
        "size": 26,
        "motor": "No",
        "folding": "No",
        "available": 0
    },
    {
        "id": "b3",
        "name": "Solo Wheel",
        "wheels": 1,
        "size": 20,
        "motor": "No",
        "folding": "No",
        "available": 7
    },
    {
        "id": "b4",
        "name": "Ridge Trail",
        "wheels": 2,
        "size": 26,
        "motor": "No",
        "folding": "No",
        "available": 3
    },
    {
        "id": "b5",
        "name": "City Folder",
        "wheels": 2,
        "size": 20,
        "motor": "No",
        "folding": "Yes",
        "available": 1
    },
    {
        "id": "b6",
        "name": "Summit Trail",
        "wheels": 2,
        "size": 24,
        "motor": "No",
        "folding": "No",
        "available": 0
    },
    {
        "id": "b7",
        "name": "Street Electric",
        "wheels": 2,
        "size": 10,
        "motor": "Yes",
        "folding": "No",
        "available": 8
    },
    {
        "id": "b8",
        "name": "Pocket Electric",
        "wheels": 2,
        "size": 12,
        "motor": "Yes",
        "folding": "Yes",
        "available": 0
    },
    {
        "id": "b9",
        "name": "Market Trike",
        "wheels": 3,
        "size": 26,
        "motor": "No",
        "folding": "No",
        "available": 2
    },
    {
        "id": "b10",
        "name": "Metro Electric",
        "wheels": 2,
        "size": 12,
        "motor": "Yes",
        "folding": "Yes",
        "available": 5
    }
]


@app.route("/bikes")
def bikes_list():
    return render_template("bikes.html", bikes=bikes)


if __name__ == '__main__':
    app.run(host='127.0.0.1', port=8080)
