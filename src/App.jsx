import './App.css'
import { useState } from 'react'
import AddUser from './AddUser'
import DisplayUser from './DisplayUser'
import UpdateObjState from './UpdateObjState';
import UpdateArrayState from './UpdateArrayState';
import UseActionState from './UseActionState';
import UserID from './UserID';
import UserAPI from './UserAPI';
import Collage from './Collage';
import { SubjectContext } from './ContextData';
import NavBar from './NavBar';
import { Routes, Route, Navigate } from 'react-router';
function App() {
    const [user, setUser] = useState();
    return (
        <>
            <div className="m-5 col">
                

                <Routes>
                    <Route element={<NavBar />}>
                        <Route path="/DisplayUser" element={<DisplayUser />} />
                        <Route path="/UpdateArrayState" element={<UpdateArrayState />} />
                        <Route path="/UseActionState" element={<UseActionState />} />
                        <Route path="/UpdateObjState" element={<UpdateObjState />} />
                        <Route path="/UserAPI" element={<UserAPI />} />
                        <Route path="/UserID/:name/:mname?/:surname?" element={<UserID />} />
                    </Route>
                    <Route path="in">
                        <Route path="/in/collage" element={<Collage />} >
                            <Route index element={<UpdateArrayState />} />
                            <Route path="UpdateObjState" element={<UpdateObjState />} />
                            <Route path="AddUser" element={<AddUser />} />
                        </Route>
                    </Route>
                    
                    <Route path="/*" element={<h1>Page Not Found....</h1>} />
                    {/*<Route path="/*" element={<Navigate to="/collage" />} />*/}
                </Routes>

                {/*<SubjectContext.Provider value="">*/}
                {/*    <Collage/>*/}
                {/*</SubjectContext.Provider>*/}
                {/*<UserID />*/}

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
