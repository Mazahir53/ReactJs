import { Navbar, Container, Nav } from 'react-bootstrap'
import { Outlet } from 'react-router'
export default function NavBar() {
    return (
        <div>
            <Navbar bg="dark" data-bs-theme="dark" className="mb-4">
                <Container>
                    <Nav className="me-auto">
                        <Nav.Link href="/DisplayUser">Home</Nav.Link>
                        <Nav.Link href="/in/collage">Collage</Nav.Link>
                        <Nav.Link href="/UpdateArrayState">Array State</Nav.Link>
                        <Nav.Link href="/UseActionState">Action State</Nav.Link>
                        <Nav.Link href="/UpdateObjState">Obj State</Nav.Link>
                    </Nav>
                </Container>
            </Navbar>
            <Outlet />
        </div>
      
    )
}