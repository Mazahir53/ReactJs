import { Form, Button } from 'react-bootstrap'
import { useActionState } from 'react';

export default function UseActionState() {

    const handleSubmit = async (prevData, FormData) => {
        let email = FormData.get("email");
        let password = FormData.get("password");

        await new Promise((resolve) => setTimeout(resolve, 2000));

        if (email && password) {
            return { message: "Form submitted successfully!", email, password }
        } else {
            return { Error: "Please fill in all fields.", email, password }
        }
    }

    const clearForm = () => {
        document.getElementById("email").value = "";
        document.getElementById("password").value = "";
    }

    const [data, action, panding] = useActionState(handleSubmit, undefined);

    return (
        <div className="row">
            <Form action={action}>
                <Form.Group className="mb-3" controlId="formBasicEmail">
                    <Form.Label>Email address</Form.Label>
                    <Form.Control type="email" placeholder="Enter email" name="email" defaultValue={data?.email} id="email" />
                    <Form.Text className="text-muted">
                        We'll never share your email with anyone else.
                    </Form.Text>
                </Form.Group>

                <Form.Group className="mb-3" controlId="formBasicPassword">
                    <Form.Label>Password</Form.Label>
                    <Form.Control type="password" placeholder="Password" name="password" defaultValue={data?.password} id="password" />
                </Form.Group>
                <Form.Group className="mb-3" controlId="formBasicCheckbox">
                    <Form.Check type="checkbox" label="Check me out" />
                </Form.Group>
                <Button variant="primary" type="submit" disabled={panding}>
                    Submit
                </Button>
                <Button variant="secondary" type="submit" className="ms-3" onClick={clearForm}>
                    Reset
                </Button>
                {
                    data?.Error && <div className="alert alert-danger mt-3" role="alert">{data?.Error}</div>
                }
                {
                    data?.message && <div className="alert alert-success mt-3" role="alert">{data?.message}</div>
                }
                <hr />
                <h3 className="my-5">
                    Email : {data?.email}
                </h3>
                <h3>
                    Password : {data?.password}
                </h3>

            </Form>
        </div>
    )
}