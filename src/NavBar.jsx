import { Navbar, Container, Nav, NavLink } from 'react-bootstrap'
import { Outlet } from 'react-router'
export default function NavBar() {
    return (
        <div>
            <Navbar bg="dark" data-bs-theme="dark" className="mb-4">
                <Container>
                    <Nav className="me-auto">
                        <NavLink href="/DisplayUser">Home</NavLink>
                        <NavLink href="/in/collage">Collage</NavLink>
                        <NavLink href="/UpdateArrayState">Array State</NavLink>
                        <NavLink href="/UseActionState">Action State</NavLink>
                        <NavLink href="/UpdateObjState">Obj State</NavLink>
                        <NavLink href="/UserAPI">User API Data</NavLink>
                    </Nav>
                </Container>
            </Navbar>
            <Outlet />
        </div>
      
    )
}