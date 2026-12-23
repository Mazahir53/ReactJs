import { useEffect, useState } from "react";

export default function UserAPI() {

	const [userData, setUserData] = useState([]);
	useEffect(() => {
		getUserData();
	}, []);

	async function getUserData() {
		const url = "https://jsonplaceholder.typicode.com/users";
		let response = await fetch(url);
		let data = await response.json();
		setUserData(data);
	}

	return (
		<div>
			<h1 className="!text-gray-600">User Data:</h1>
			{userData && userData.map((user) => (
				<ul className="!pl-[10px]">
					<li>{user.id}. {user.name} - {user.email}</li>
				</ul>
			))}
		</div>
	)
}