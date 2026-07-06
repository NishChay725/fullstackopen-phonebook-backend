const Persons = ({ persons, del }) => {
  return (
    <div>
      {persons.map((person) => (
        <p key={person.id}>
          {person.name} {person.number}
          <button onClick={() => del(person.id)}>❌</button>
        </p>
      ))}
    </div>
  );
};

export default Persons;