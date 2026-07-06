import { useEffect, useState } from "react";
import Filter from "./components/filter";
import PersonForm from "./components/personform";
import Persons from "./components/person";
import personService from "./services/personService";
import Notification from "./components/Notification";

const App = () => {
  const [persons, setPersons] = useState([]);
  const [newName, setNewName] = useState("");
  const [no, setno] = useState("");

  const [search, setsearch] = useState("");

  const [notification, setNotification] = useState(null);

  useEffect(() => {
    personService.getAll().then((persons) => {
      setPersons(persons);
    });
  }, []);

  async function formhandling(e) {
    e.preventDefault();

    if (!newName.trim() || !no.trim()) {
      alert("Name and Number are required");
      return;
    }

    const existingPerson = persons.find(
      (person) =>
        person.name.toLowerCase().trim() === newName.toLowerCase().trim(),
    );

    if (existingPerson) {
      const confirmUpdate = window.confirm(
        `${newName} already exists. Replace the old number with the new one?`,
      );

      if (!confirmUpdate) return;

      const changedPerson = {
        ...existingPerson,
        number: no,
      };

      try {
        const response = await personService.update(
          existingPerson.id,
          changedPerson,
        );

        setPersons((prev) =>
          prev.map((person) =>
            person.id === existingPerson.id ? response : person,
          ),
        );

        setNotification({
          message: `Changed ${response.name}'s number`,
          type: "success",
        });

        setTimeout(() => {
          setNotification(null);
        }, 5000);

        setNewName("");
        setno("");
      } catch (error) {
        setNotification({
          message: `Information of ${existingPerson.name} has already been removed from server`,
          type: "error",
        });

        setTimeout(() => {
          setNotification(null);
        }, 5000);

        setPersons((prev) =>
          prev.filter((person) => person.id !== existingPerson.id),
        );
      }

      return;
    }

    const newPerson = {
      name: newName,
      number: no,
    };

    try {
      const response = await personService.create(newPerson);

      setPersons((prev) => prev.concat(response));

      setNotification({
        message: `Added ${response.name}`,
        type: "success",
      });

      setTimeout(() => {
        setNotification(null);
      }, 5000);

      setNewName("");
      setno("");
    } catch (error) {
      setNotification({
        message: "something went wrong",
        type: "error",
      });
    }
  }

  async function del(id) {
    const person = persons.find((p) => p.id === id);

    if (!person) return;

    const confirmDelete = window.confirm(`Delete ${person.name}?`);

    if (!confirmDelete) return;

    try {
      await personService.remove(id);

      setPersons((prev) => prev.filter((p) => p.id !== id));

      setNotification({
        message: `Deleted ${person.name}`,
        type: "success",
      });

      setTimeout(() => {
        setNotification(null);
      }, 5000);
    } catch (error) {
      setNotification({
        message: `Information of ${person.name} has already been removed from server`,
        type: "error",
      });

      setTimeout(() => {
        setNotification(null);
      }, 5000);

      setPersons((prev) => prev.filter((p) => p.id !== id));
    }
  }

  const filtered = persons.filter((person) =>
    person.name.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div>
      <h2>Phonebook</h2>

      <Notification notification={notification} />

      <Filter search={search} setsearch={setsearch} />

      <PersonForm
        newName={newName}
        setNewName={setNewName}
        no={no}
        setno={setno}
        formhandling={formhandling}
      />

      <h2>Numbers</h2>

      <Persons persons={filtered} del={del} />

      <h2>Total Contacts : {persons.length}</h2>
    </div>
  );
};

export default App;
