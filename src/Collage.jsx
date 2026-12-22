import { NavLink, Outlet } from "react-router";
export default function Collage() {
    return (
        <div className="p-4">
            <h1>Collage Componenent</h1>
            <ul className="d-flex justify-content-evenly list-unstyled bg-primary text-white p-3 mt-3">
                <li><NavLink to="/DisplayUser" className="text-white"  >Display User</NavLink></li>
                <li><NavLink to="" className="text-white">Student</NavLink></li>
                <li> <NavLink to="UpdateObjState" className="text-white">Teachers</NavLink></li>
                <li> <NavLink to="AddUser" className={({ isActive }) => isActive ? 'font-bold text-black' : 'text-white'}>Add User</NavLink></li>
            </ul>
            <Outlet />
        </div>
    )
}