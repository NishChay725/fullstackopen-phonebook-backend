

const PersonForm = ({ newName, setNewName, no, setno, formhandling }) => {
    return (
        <form onSubmit={formhandling}>
            <h2>Add a new</h2>
            <div>
                name:
                <input value={newName} onChange={(e) => setNewName(e.target.value)} />
                number:
                <input value={no} onChange={(e) => setno(e.target.value)} />
            </div>
            <div>
                <button type="submit">add</button>
            </div>
        </form>
    )
}
export default PersonForm