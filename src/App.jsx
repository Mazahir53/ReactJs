import './App.css'
import { useState } from 'react'
import AddUser from './AddUser'
import DisplayUser from './DisplayUser'
import UpdateObjState from './UpdateObjState';
import UpdateArrayState from './UpdateArrayState';
import UseActionState from './UseActionState';
import UserID from './UserID';
function App() {
    const [user, setUser] = useState();
    return (
        <>
            <div className="m-5 col">

                <UserID />

                {/*<UseActionState />*/}

                {/*<UpdateArrayState />*/}

                {/*<UpdateObjState />*/}


                {/*<AddUser addUser={setUser} />*/}
                {/*<DisplayUser userName={user} />*/}
            </div>
        </>
    )
}

export default App
