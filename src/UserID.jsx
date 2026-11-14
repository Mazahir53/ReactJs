import { useId } from "react";

export default function UserID() {
    const fname = useId();
    const lname = useId();
    const btn = useId();
    return (
        <form>
            <label htmlFor={fname}>First name:</label><br />
            <input type="text" id={fname} name="fname" /><br />
            <label for={lname}>Last name:</label><br />
            <input type="text" id={lname} name="lname" />
            <br /><br />
            <button type="submit" id={btn}>Submit</button>
        </form>
    )
}