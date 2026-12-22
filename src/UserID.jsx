import { useId } from "react";
import { useParams, Link } from "react-router";

export default function UserID() {
    const fname = useId();
    const mname = useId();
    const lname = useId();
    const btn = useId();
    const paramData = useParams();
    console.log(paramData);   
    return (
        <div>
            <form>
                <label htmlFor={fname}>First name:</label><br />
                <input type="text" id={fname} name="fname" className="bg-white p-1 border-2 rounded text-black" value={paramData.name} /><br />
                <label htmlFor={mname}>Middle name:</label><br />
                <input type="text" id={mname} name="mname" className="bg-white p-1 border-2 rounded text-black" value={paramData.mname} /><br />
                <label htmlFor={lname}>Last name:</label><br />
                <input type="text" id={lname} name="lname" className="bg-white p-1 border-2 rounded text-black" value={paramData.surname} />
                <br /><br />
                <button type="submit" id={btn} className="rounded bg-sky-500 px-4 py-2 text-sm font-semibold text-white">Submit</button>
            </form>

            <h1 className="py-4">User Details: {paramData.name} {paramData.mname} {paramData.surname}</h1>
            

            <h4>Back to <Link to={"/UpdateObjState"}>User Object State</Link></h4>
        </div>
    )
}