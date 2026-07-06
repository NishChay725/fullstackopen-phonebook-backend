

const Filter = ({search,setsearch}) =>{
    return(
        <div>
            <input type="text" value={search} onChange={(e) => setsearch(e.target.value)} />
        </div>
    )
}
export default Filter