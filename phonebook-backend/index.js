const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

app.use(express.static('dist'))

const persons = [
  { id: 1, name: "Arto Hellas", number: "040-123456" },
  { id: 2, name: "Ada Lovelace", number: "39-44-5323523" },
  { id: 3, name: "Dan Abramov", number: "12-43-234345" },
  { id: 4, name: "Mary Poppendieck", number: "39-23-6423122" },
  { id: 5, name: "Linus Torvalds", number: "040-987654" },
  { id: 6, name: "Grace Hopper", number: "555-123456" },
  { id: 7, name: "Alan Turing", number: "555-987654" },
  { id: 8, name: "Margaret Hamilton", number: "555-246810" },
  { id: 9, name: "Dennis Ritchie", number: "555-135790" },
  { id: 10, name: "Bjarne Stroustrup", number: "555-864209" }
];



app.get('/api/persons', (request, response) => {
  response.json(persons);
});

app.get('/api/persons/:id', (request, response) => {
  const id = Number(request.params.id);
  const person = persons.find(person => person.id === id);

  if (person) {
    response.json(person);
  } else {
    response.status(404).end();
  }
});

app.get('/info', (request, response) => {
  const count = persons.length;
  const date = new Date();

  response.send(`
    <p>Phonebook has info for ${count} people</p>
    <p>${date}</p>
  `);
});

const generateId = () => {
  const maxId =
    persons.length > 0
      ? Math.max(...persons.map(person => person.id))
      : 0;

  return maxId + 1;
};

app.post('/api/persons', (request, response) => {
  const newPerson = request.body;

  const person = {
    ...newPerson,
    id: generateId()
  };

  persons.push(person);

  response.json(person);
});

const PORT = process.env.PORT || 3001;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});